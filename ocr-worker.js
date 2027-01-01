/* 錢包帳本 · 100% 本機離線 OCR Web Worker (Self-hosted Tesseract LSTM WASM) */
'use strict';

const OCR_CACHE_NAME = 'pocket-ledger-ocr-v1';
let tessModule = null;
let tessApi = null;
let initPromise = null;

function postProgress(pct, label) {
  self.postMessage({ type: 'progress', pct, label });
}

async function fetchCachedArrayBuffer(url) {
  let cache = null;
  try {
    if (typeof caches !== 'undefined') {
      cache = await caches.open(OCR_CACHE_NAME);
      const cached = await cache.match(url, { ignoreSearch: true });
      if (cached && cached.ok) {
        return await cached.arrayBuffer();
      }
    }
  } catch (e) {
    // Cache API unavailable; fall through to same-origin fetch
  }

  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`無法載入離線模型 (${resp.status})，請先連線一次以完成本機快取`);
  }
  const clone = resp.clone();
  if (cache) {
    try { await cache.put(url, clone); } catch (e) {}
  }
  return await resp.arrayBuffer();
}

async function gunzipIfNeeded(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  // Check gzip magic header 0x1F 0x8B (in case server already transparently decompressed)
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('此瀏覽器版本不支援內置解壓縮，請更新 iOS 或改用望圖填寫');
    }
    const ds = new DecompressionStream('gzip');
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const reader = ds.readable.getReader();
    const chunks = [];
    let totalLen = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      totalLen += value.byteLength;
    }
    const out = new Uint8Array(totalLen);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    return out;
  }
  return bytes;
}

async function ensureInitialized() {
  if (tessApi) return tessApi;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    postProgress(12, '載入本機離線辨識引擎（首次會自動快取）...');
    importScripts('./ocr/tesseract-core-lstm.js');

    postProgress(28, '載入 WASM 核心...');
    const wasmBuf = await fetchCachedArrayBuffer('./ocr/tesseract-core-lstm.wasm');

    postProgress(48, '載入繁體中文離線語言包...');
    const chiRaw = await fetchCachedArrayBuffer('./ocr/chi_tra.traineddata.gz');
    const chiBytes = await gunzipIfNeeded(chiRaw);

    postProgress(68, '載入英文與數字離線語言包...');
    const engRaw = await fetchCachedArrayBuffer('./ocr/eng.traineddata.gz');
    const engBytes = await gunzipIfNeeded(engRaw);

    postProgress(82, '啟動手機本機 OCR 引擎...');
    tessModule = await self.TesseractCore({
      wasmBinary: new Uint8Array(wasmBuf),
      locateFile: (f) => './ocr/' + f
    });

    tessModule.FS.writeFile('/chi_tra.traineddata', chiBytes);
    tessModule.FS.writeFile('/eng.traineddata', engBytes);

    const api = new tessModule.TessBaseAPI();
    // OEM_LSTM_ONLY = 1, PSM_AUTO = 3
    const rc = api.Init('/', 'chi_tra+eng', 1);
    if (rc !== 0) {
      throw new Error('離線 OCR 初始化失敗');
    }
    api.SetPageSegMode(3);
    tessApi = api;
    return api;
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}

self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.type === 'warmup') {
    try {
      await ensureInitialized();
      self.postMessage({ type: 'ready' });
    } catch (err) {
      self.postMessage({ type: 'error', id: msg.id, error: err && err.message ? err.message : String(err) });
    }
    return;
  }

  if (msg.type === 'recognize') {
    const id = msg.id;
    try {
      const api = await ensureInitialized();
      postProgress(90, '得意仔正在幫你睇單據銀碼同商戶...');
      const pngBytes = new Uint8Array(msg.imageBuffer);
      tessModule.FS.writeFile('/input', pngBytes);
      api.SetImageFile();
      const text = api.GetUTF8Text() || '';
      try { tessModule.FS.unlink('/input'); } catch (e) {}
      postProgress(100, '辨識完成！');
      self.postMessage({ type: 'result', id, text });
    } catch (err) {
      self.postMessage({ type: 'error', id, error: err && err.message ? err.message : String(err) });
    }
  }
};
