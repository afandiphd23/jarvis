/* Kuih TTS frontend bundle for JARVIS (classic script, lazy-loaded on first SEBUT).
   Vendored from @suarify/kuih-tts 0.4.9 rojak-only sources (Apache-2.0, see
   LICENSE/NOTICE in this folder), mechanically bundled from the ES modules
   proven in drfendi Studio Suara. Large dictionaries (en-lexicon.json,
   zh.json, lexicon-e.json, bm-words.json) stay as separate same-origin JSON
   assets and are injected via KuihJarvis.setEnLexicon/setZhData/setLexE/
   setBmWords before loadTTS. This is synthetic speech; disclose when used. */
(function(){
'use strict';
var __K={data:{},cache:{}};
function __def(name,fn){__K[name]=function(){if(!__K.cache[name])__K.cache[name]=fn();return __K.cache[name];};}

__def('mod_voices',function(){
// Kuih TTS voices: 8 rojak speakers (1M/2M/9M), 2 pure-Hokkien voices
// (1M/9M) and 2 pure-Cantonese (HK) voices. Repositories are public under
// Suarify on Hugging Face, named
// kuih-tts-<voice>-<rojak|rojak-tamil|hokkien|cantonese>-<1mb|2mb|9mb>-v0.1.
// Standardized local names are kuih-tts-<size>-<voice>-<version>;
// `file` is the published HF filename. RTF/speed are local graph-inference
// measurements (1 thread, median); see README.
const R = (n, kind, size, ver = '0.1') => `Suarify/kuih-tts-${n}-${kind}-${size}-v${ver}`;
const card = (repo) => `https://huggingface.co/${repo}/tree/main`;

const size = (repo, file, bytes, pitch, eq, rtf, speedX) =>
  Object.freeze({ repo, file, bytes, pitch, eq, rtf, speedX, card: card(repo) });

const rojak = (n, kind, f2, f9, p1, r1, p2, r2, p9, r9, eq, pitch = 0, repo9) => Object.freeze({
  '1m': size(R(n, kind, '1mb'), `kuih-tts-1mb-${n}-v0.1.onnx`,
    (n === 'yiklun' || n === 'yogesh' || n === 'yazir' || n === 'yogeshan') ? 986248 : 986120, pitch, eq, p1, r1),
  '2m': size(R(n, kind, '2mb'), f2, ({ yeeling: 1998285, yiklun: 1998759, yamini: 1998267, yogesh: 1998395, yana: 1998239, yazir: 1998413, yashini: 1998267, yogeshan: 1998395 })[n], pitch, eq, p2, r2),
  '9m': size(repo9 || R(n, kind, '9mb'), f9,
    (n === 'yiklun' || n === 'yogesh' || n === 'yazir' || n === 'yogeshan') ? 9271074
      : n === 'yeeling' ? 9271151 : 9270946, pitch, eq, p9, r9),
});

const baseVoices = Object.freeze({
  yeeling: Object.freeze({
    name: 'Yeeling', gender: 'female', tamil: false,
    sizes: rojak('yeeling', 'rojak', 'kuih-tts-2m-lenglui-0.1.onnx', 'yeeling_v0.2_int8.onnx',
      0.033, 30.4, 0.039, 25.9, 0.047, 21.4, false, 1, R('yeeling', 'rojak', '9mb', '0.2')),
  }),
  yiklun: Object.freeze({
    name: 'Yiklun', gender: 'male', tamil: false,
    sizes: rojak('yiklun', 'rojak', 'kuih-tts-2m-lengchai-0.1.onnx', 'yeelun_v1_int8.onnx',
      0.040, 24.8, 0.047, 21.2, 0.049, 20.4, false),
  }),
  yamini: Object.freeze({
    name: 'Yamini', gender: 'female', tamil: false,
    sizes: rojak('yamini', 'rojak', 'kuih-tts-2m-yamini-0.1.onnx', 'yamini_v1_int8.onnx',
      0.032, 31.6, 0.041, 24.6, 0.043, 23.5, true),
  }),
  yogesh: Object.freeze({
    name: 'Yogesh', gender: 'male', tamil: false,
    sizes: rojak('yogesh', 'rojak', 'kuih-tts-2m-yogesh-0.1.onnx', 'yogesh_v1_int8.onnx',
      0.040, 25.1, 0.047, 21.3, 0.051, 19.8, true),
  }),
  yana: Object.freeze({
    name: 'Yana', gender: 'female', tamil: false,
    sizes: rojak('yana', 'rojak', 'kuih-tts-2m-yana-0.1.onnx', 'yana_v1_int8.onnx',
      0.034, 29.9, 0.043, 23.2, 0.043, 23.2, true),
  }),
  yazir: Object.freeze({
    name: 'Yazir', gender: 'male', tamil: false,
    sizes: rojak('yazir', 'rojak', 'kuih-tts-2m-yazir-0.1.onnx', 'yazir_v1_int8.onnx',
      0.040, 24.8, 0.047, 21.4, 0.050, 20.1, true),
  }),
  yashini: Object.freeze({
    name: 'Yashini', gender: 'female', tamil: true,
    sizes: rojak('yashini', 'rojak-tamil', 'kuih-tts-2m-yashini-0.1.onnx', 'yashini_v1_int8.onnx',
      0.033, 30.4, 0.039, 25.8, 0.042, 24.1, true),
  }),
  yogeshan: Object.freeze({
    name: 'Yogeshan', gender: 'female', tamil: true,
    sizes: rojak('yogeshan', 'rojak-tamil', 'kuih-tts-2m-yogeshan-0.1.onnx', 'yogeshan_v1_int8.onnx',
      0.041, 24.3, 0.054, 18.6, 0.054, 18.6, true),
  }),
  yeelian: Object.freeze({
    name: 'Yeelian', gender: 'female', tamil: false, hokkien: true,
    sizes: Object.freeze({
      '1m': size(R('yeelian', 'hokkien', '1mb'), 'kuih-tts-1mb-hokkien-yeelian-v0.1.onnx', 986120, 0, false, 0.045, 22.5),
      '9m': size(R('yeelian', 'hokkien', '9mb'), 'yeelian_v1_int8.onnx', 9270946, 0, false, 0.044, 22.9),
    }),
  }),
  yiklung: Object.freeze({
    name: 'Yiklung', gender: 'male', tamil: false, hokkien: true,
    sizes: Object.freeze({
      '1m': size(R('yiklung', 'hokkien', '1mb'), 'kuih-tts-1mb-hokkien-yiklung-v0.1.onnx', 986248, 0, false, 0.056, 17.8),
      '9m': size(R('yiklung', 'hokkien', '9mb'), 'yiklung_v1_int8.onnx', 9271074, 0, false, 0.076, 13.2),
    }),
  }),
  yeelinghk: Object.freeze({
    name: 'Yeeling HK', gender: 'female', tamil: false, cantonese: true,
    sizes: Object.freeze({
      '1m': size(R('yeeling', 'cantonese', '1mb'), 'kuih-tts-yeeling-cantonese-1mb-v0.1.onnx', 986120, 0, false, 0.033, 30.1),
      '9m': size(R('yeeling', 'cantonese', '9mb'), 'yeeling-hk_v1_int8.onnx', 9270946, 0, false, 0.046, 21.8),
    }),
  }),
  yiklunghk: Object.freeze({
    name: 'Yiklung HK', gender: 'male', tamil: false, cantonese: true,
    sizes: Object.freeze({
      '9m': size(R('yiklung', 'cantonese', '9mb'), 'yiklung-hk_v1_int8.onnx', 9271074, 0, false, 0.053, 18.7),
    }),
  }),
});

const fastNames = {
  "yamini": "kuih-tts-yamini-rojak-1mb-fast-0.1",
  "yana": "kuih-tts-yana-rojak-1mb-fast-0.1",
  "yashini": "kuih-tts-yashini-rojak-tamil-1mb-fast-0.1",
  "yazir": "kuih-tts-yazir-rojak-1mb-fast-0.1",
  "yeelian": "kuih-tts-yeelian-hokkien-1mb-fast-0.1",
  "yeelinghk": "kuih-tts-yeeling-cantonese-1mb-fast-0.1",
  "yeeling": "kuih-tts-yeeling-rojak-1mb-fast-0.1",
  "yiklun": "kuih-tts-yiklun-rojak-1mb-fast-0.1",
  "yiklunghk": "kuih-tts-yiklung-cantonese-1mb-fast-0.1",
  "yiklung": "kuih-tts-yiklung-hokkien-1mb-fast-0.1",
  "yogesh": "kuih-tts-yogesh-rojak-1mb-fast-0.1",
  "yogeshan": "kuih-tts-yogeshan-rojak-tamil-1mb-fast-0.1"
};
const VOICES = Object.freeze(Object.fromEntries(Object.entries(baseVoices).map(([key, info]) => {
  const name = fastNames[key];
  if (!name) return [key, info];
  const source = info.sizes['1m'] || info.sizes['9m'];
  const fast = size('Suarify/' + name, name + '.onnx', 987449, source.pitch, source.eq, null, null);
  return [key, Object.freeze({...info, sizes: Object.freeze({fast, ...info.sizes})})];
})));

// Legacy demo keys accepted for the 2m graphs.
const VOICE_ALIASES = Object.freeze({ lenglui: 'yeeling', lengchai: 'yiklun' });

const DEFAULT_VOICE = 'yeeling';
const DEFAULT_SIZE = '1m';

function resolveVoice(voice = DEFAULT_VOICE, sizeName) {
  const keyRaw = String(voice).toLowerCase();
  const aliased = VOICE_ALIASES[keyRaw];
  const key = aliased || keyRaw;
  let sizeKey = aliased && sizeName === undefined ? '2m' : String(sizeName || DEFAULT_SIZE).toLowerCase();
  const info = VOICES[key];
  if (!info) throw new Error(`Unknown voice "${voice}". Choose one of: ${Object.keys(VOICES).join(', ')}`);
  let cfg = info.sizes[sizeKey];
  if (!cfg && Object.keys(info.sizes).length === 1) {
    sizeKey = Object.keys(info.sizes)[0];
    cfg = info.sizes[sizeKey];
  }
  if (!cfg && sizeName === undefined) {
    // Default size unavailable for this voice (e.g. yiklunghk has no 1m):
    // fall back to 9m, matching the pre-Fast default, else the first size.
    sizeKey = info.sizes['9m'] ? '9m' : Object.keys(info.sizes)[0];
    cfg = info.sizes[sizeKey];
  }
  if (!cfg) {
    throw new Error(`Unknown size "${sizeName}" for ${info.name}. Available: ${Object.keys(info.sizes).join(', ')}`);
  }
  return { key, info, sizeKey, cfg };
}

function listVoices() {
  return Object.entries(VOICES).map(([key, info]) => ({
    key,
    name: info.name,
    gender: info.gender,
    tamil: info.tamil,
    hokkien: !!info.hokkien,
    cantonese: !!info.cantonese,
    sizes: Object.fromEntries(Object.entries(info.sizes).map(([s, c]) => [s, {
      repo: c.repo, file: c.file, bytes: c.bytes, pitch: c.pitch, eq: c.eq,
      rtf: c.rtf, speedX: c.speedX, card: c.card,
    }])),
  }));
}
return {DEFAULT_SIZE, DEFAULT_VOICE, VOICES, VOICE_ALIASES, listVoices, resolveVoice};
});
__def('mod_wav',function(){
// Minimal mono 16-bit PCM WAV encoder. Works in browsers and Node.
// Returns an ArrayBuffer; wrap in a Blob for the browser or Buffer for Node.

function clamp16(x) {
  const s = Math.max(-1, Math.min(1, x));
  return s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff);
}

function encodeWav(samples, sampleRate = 24000) {
  const n = samples.length;
  const buffer = new ArrayBuffer(44 + n * 2);
  const view = new DataView(buffer);

  const ascii = (offset, text) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };

  ascii(0, 'RIFF');
  view.setUint32(4, 36 + n * 2, true);
  ascii(8, 'WAVE');
  ascii(12, 'fmt ');
  view.setUint32(16, 16, true);          // PCM chunk size
  view.setUint16(20, 1, true);           // PCM format
  view.setUint16(22, 1, true);           // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);           // block align
  view.setUint16(34, 16, true);          // bits per sample
  ascii(36, 'data');
  view.setUint32(40, n * 2, true);

  for (let i = 0; i < n; i++) view.setInt16(44 + i * 2, clamp16(samples[i]), true);
  return buffer;
}

function concatFloat32(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Float32Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}
return {concatFloat32, encodeWav};
});
__def('mod_engine',function(){
// ONNX loading + inference for Kuih graphs (onnxruntime-web in browsers,
// onnxruntime-node in Node), plus the per-voice EQ post-filter (FFT),
// matching the Python synth scripts' spectral shaping.
const eqData={"yamini-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.7,-0.2,-0.4,-0.3,-0.2,-0.5,0.2,0.2,0.3,-0.2,-0.3,0.8,0.7,0.8,0.6,0.9,0.2,0.5,1.1,0.4]},"yamini-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.7,-0.2,-0.4,-0.3,-0.2,-0.5,0.2,0.2,0.3,-0.2,-0.3,0.8,0.7,0.8,0.6,0.9,0.2,0.5,1.1,0.4]},"yamini-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.7,-0.2,-0.4,-0.3,-0.2,-0.5,0.2,0.2,0.3,-0.2,-0.3,0.8,0.7,0.8,0.6,0.9,0.2,0.5,1.1,0.4]},"yogesh-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.2,0.1,0.1,-0.1,0.1,0.0,-0.0,-0.1,0.0,0.4,0.3,0.5,1.0,0.8,0.6,0.5,0.3,0.6,0.8,-0.1]},"yogesh-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.2,0.1,0.1,-0.1,0.1,0.0,-0.0,-0.1,0.0,0.4,0.3,0.5,1.0,0.8,0.6,0.5,0.3,0.6,0.8,-0.1]},"yogesh-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.2,0.1,0.1,-0.1,0.1,0.0,-0.0,-0.1,0.0,0.4,0.3,0.5,1.0,0.8,0.6,0.5,0.3,0.6,0.8,-0.1]},"yana-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.82,0.22,-0.1,-0.06,-0.02,-0.01,0.06,0.27,0.41,0.3,0.24,0.52,0.89,0.9,0.82,0.73,0.3,0.06,0.29,0.44]},"yana-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.82,0.22,-0.1,-0.06,-0.02,-0.01,0.06,0.27,0.41,0.3,0.24,0.52,0.89,0.9,0.82,0.73,0.3,0.06,0.29,0.44]},"yana-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.82,0.22,-0.1,-0.06,-0.02,-0.01,0.06,0.27,0.41,0.3,0.24,0.52,0.89,0.9,0.82,0.73,0.3,0.06,0.29,0.44]},"yazir-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.01,0.08,0.08,0.02,0.08,0.2,0.14,-0.08,-0.18,-0.29,-0.45,-0.38,-0.12,0.29,0.56,0.62,0.64,0.62,0.7,0.7]},"yazir-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.01,0.08,0.08,0.02,0.08,0.2,0.14,-0.08,-0.18,-0.29,-0.45,-0.38,-0.12,0.29,0.56,0.62,0.64,0.62,0.7,0.7]},"yazir-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[0.01,0.08,0.08,0.02,0.08,0.2,0.14,-0.08,-0.18,-0.29,-0.45,-0.38,-0.12,0.29,0.56,0.62,0.64,0.62,0.7,0.7]},"yashini-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[1.3,0.3,-0.1,-0.0,-0.2,-0.2,0.0,0.7,0.9,0.5,0.5,1.8,1.0,1.0,0.5,1.0,0.6,0.5,0.7,0.3]},"yashini-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[1.3,0.3,-0.1,-0.0,-0.2,-0.2,0.0,0.7,0.9,0.5,0.5,1.8,1.0,1.0,0.5,1.0,0.6,0.5,0.7,0.3]},"yashini-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[1.3,0.3,-0.1,-0.0,-0.2,-0.2,0.0,0.7,0.9,0.5,0.5,1.8,1.0,1.0,0.5,1.0,0.6,0.5,0.7,0.3]},"yogeshan-1m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[-0.3,-0.3,0.1,-0.1,0.0,0.2,0.1,-0.1,-0.0,0.8,0.6,0.4,0.3,0.1,0.2,0.4,-0.2,0.0,0.3,-0.4]},"yogeshan-2m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[-0.3,-0.3,0.1,-0.1,0.0,0.2,0.1,-0.1,-0.0,0.8,0.6,0.4,0.3,0.1,0.2,0.4,-0.2,0.0,0.3,-0.4]},"yogeshan-9m":{"hz":[125.0,157.0,198.0,250.0,315.0,397.0,500.0,630.0,794.0,1000.0,1260.0,1587.0,2000.0,2520.0,3175.0,4000.0,5040.0,6350.0,8000.0,10079.0],"db":[-0.3,-0.3,0.1,-0.1,0.0,0.2,0.1,-0.1,-0.0,0.8,0.6,0.4,0.3,0.1,0.2,0.4,-0.2,0.0,0.3,-0.4]}};

let ortPromise;
const ORT_BROWSER_URL = '';

async function loadOrt() {
  if (!ortPromise) {
    ortPromise = (async () => {
      const inNode = typeof process !== 'undefined' && process.versions?.node && typeof window === 'undefined';
      if (inNode) return import('onnxruntime-node');
      if (typeof window !== 'undefined' && window.ort) return window.ort;
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = ORT_BROWSER_URL;
        s.onload = resolve;
        s.onerror = () => reject(new Error('Failed to load onnxruntime-web from ' + ORT_BROWSER_URL));
        document.head.appendChild(s);
      });
      return window.ort;
    })();
  }
  return ortPromise;
}

function hfTokenFromEnv() {
  try {
    if (typeof process !== 'undefined' && process.env?.HF_TOKEN) return process.env.HF_TOKEN;
  } catch { /* browser */ }
  return undefined;
}

async function fetchBytes(url, { token, progressCallback } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Failed to fetch model (${res.status}) from ${url}` +
    (res.status === 401 || res.status === 403 ? ' — this repo may be private: pass hfToken or a direct modelUrl' : ''));
  const total = Number(res.headers.get('content-length') || 0);
  if (progressCallback && res.body?.getReader) {
    const reader = res.body.getReader();
    const chunks = [];
    let loaded = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.length;
      progressCallback(loaded, total);
    }
    const out = new Uint8Array(loaded);
    let off = 0;
    for (const c of chunks) { out.set(c, off); off += c.length; }
    return out;
  }
  return new Uint8Array(await res.arrayBuffer());
}

async function readLocalFile(path) {
  const fs = await import('node:fs/promises');
  return new Uint8Array(await fs.readFile(path));
}

// Resolve model bytes: explicit URL/path first, then the published HF repo.
async function fetchModelBytes(cfg, { modelUrl, modelPath, hfToken, progressCallback } = {}) {
  if (modelPath) return readLocalFile(modelPath);
  if (modelUrl) return fetchBytes(modelUrl, { progressCallback });
  const url = `https://huggingface.co/${cfg.repo}/resolve/main/${cfg.file}`;
  return fetchBytes(url, { token: hfToken || hfTokenFromEnv(), progressCallback });
}

async function createSession(cfg, options = {}) {
  const ort = await loadOrt();
  const inBrowser = typeof window !== 'undefined';
  if (inBrowser && ort.env?.wasm) {
    ort.env.wasm.wasmPaths = options.wasmPaths || '';
    // Embedded frames are not cross-origin isolated: threaded WASM needs
    // SharedArrayBuffer, so fall back to one thread there.
    if (typeof self !== 'undefined' && !self.crossOriginIsolated) ort.env.wasm.numThreads = 1;
  }
  const bytes = await fetchModelBytes(cfg, options);
  const provider = options.provider || 'auto';
  const tries = provider === 'auto'
    ? (inBrowser ? ['wasm'] : ['cpu'])
    : provider === 'webgpu'
      ? (inBrowser ? ['webgpu', 'wasm'] : ['cpu'])
      : [provider];
  let lastErr;
  for (const p of tries) {
    try {
      const session = await ort.InferenceSession.create(bytes, { executionProviders: [p] });
      return { ort, session, provider: p };
    } catch (e) {
      lastErr = e;
      console.warn(`KuihTTS: provider ${p} failed`, e);
    }
  }
  throw lastErr;
}

// --- EQ post-filter (same curves as the Python synth scripts) ---

function fft(re, im, invert) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (invert ? 2 : -2) * Math.PI / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cwr = 1, cwi = 0;
      for (let j = 0; j < len / 2; j++) {
        const ur = re[i + j], ui = im[i + j];
        const vr = re[i + j + len / 2] * cwr - im[i + j + len / 2] * cwi;
        const vi = re[i + j + len / 2] * cwi + im[i + j + len / 2] * cwr;
        re[i + j] = ur + vr; im[i + j] = ui + vi;
        re[i + j + len / 2] = ur - vr; im[i + j + len / 2] = ui - vi;
        const nwr = cwr * wr - cwi * wi;
        cwi = cwr * wi + cwi * wr;
        cwr = nwr;
      }
    }
  }
  if (invert) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}

function applyEq(samples, mode, table) {
  if (mode === 'off' || !table) return Float32Array.from(samples);
  const n0 = samples.length;
  let n = 1;
  while (n < n0) n <<= 1;
  const re = new Float64Array(n), im = new Float64Array(n);
  re.set(samples);
  fft(re, im, false);
  const { hz, db } = table;
  const logHz = hz.map((f) => Math.log2(f));
  const bright = mode === 'bright';
  for (let k = 0; k <= n / 2; k++) {
    const freq = k * 24000 / n;
    const lf = Math.log2(Math.max(freq, 1));
    let gainDb;
    if (lf <= logHz[0]) gainDb = db[0];
    else if (lf >= logHz[logHz.length - 1]) gainDb = db[db.length - 1];
    else {
      let i = 0;
      while (logHz[i + 1] < lf) i++;
      const t = (lf - logHz[i]) / (logHz[i + 1] - logHz[i]);
      gainDb = db[i] + t * (db[i + 1] - db[i]);
    }
    if (bright) gainDb += 3.0 * Math.exp(-0.5 * (((lf - Math.log2(3200)) / 0.55) ** 2));
    const g = 10 ** (gainDb / 20);
    re[k] *= g; im[k] *= g;
    if (k > 0 && k < n / 2) { re[n - k] *= g; im[n - k] *= g; }
  }
  fft(re, im, true);
  const out = new Float32Array(n0);
  let pk = 0;
  for (let i = 0; i < n0; i++) { out[i] = re[i]; pk = Math.max(pk, Math.abs(re[i])); }
  if (pk > 0.97) { const s = 0.97 / pk; for (let i = 0; i < n0; i++) out[i] *= s; }
  return out;
}

function eqTableFor(key) {
  return eqData[key] || null;
}

// Run the graph once for one token-id chunk. Returns mono float32 samples.
async function runGraph(ort, session, ids, { speed = 1, pitch = 0, range = 1, eq = 'match', eqTable = null, volume = 1 } = {}) {
  const input = new ort.Tensor('int64', BigInt64Array.from(ids, (v) => BigInt(v)), [1, ids.length]);
  const f = (v) => new ort.Tensor('float32', Float32Array.of(v), [1]);
  // Some graphs declare fewer inputs (e.g. Yeeling 9M v0.2 has no pitch/range);
  // only feed the controls the session actually declares.
  const names = session.inputNames || [];
  const feeds = { input_ids: input, speed: f(speed) };
  if (!names.length || names.includes('pitch')) feeds.pitch = f(pitch);
  if (!names.length || names.includes('range')) feeds.range = f(range);
  const out = await session.run(feeds);
  const wave = out.waveform.data;
  let peak = 0;
  for (const x of wave) peak = Math.max(peak, Math.abs(x));
  if (!wave.length || !Number.isFinite(peak)) throw new Error('Invalid waveform from model');
  const audio = applyEq(wave, eq, eqTable);
  const v = Number.isFinite(Number(volume)) ? Math.max(0, Number(volume)) : 1;
  if (v === 1) return audio;
  const scaled = new Float32Array(audio.length);
  let pk = 0;
  for (let i = 0; i < audio.length; i++) { scaled[i] = audio[i] * v; pk = Math.max(pk, Math.abs(scaled[i])); }
  if (pk > 0.99) { const s = 0.99 / pk; for (let i = 0; i < scaled.length; i++) scaled[i] *= s; }
  return scaled;
}
return {ORT_BROWSER_URL, applyEq, createSession, eqTableFor, fetchModelBytes, loadOrt, runGraph};
});
__def('mod_en_norm',function(){
// English number/money/time normaliser. Port of vendor/en_norm.py.
const EN_ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const EN_TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const EN_ORD_ONES = ['zeroth','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth'];
const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const EN_MONTH_RE = '(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)';
const EN_MONTH_ABBR = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12 };

function stripAccents(text) {
  return text.normalize('NFD').replace(/\p{Mn}/gu, '').normalize('NFC');
}
function enCardinal(n) {
  n = Math.trunc(n);
  if (n < 20) return EN_ONES[n];
  if (n < 100) { const t = Math.floor(n / 10), r = n % 10; return EN_TENS[t] + (r ? ' ' + EN_ONES[r] : ''); }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return EN_ONES[h] + ' hundred' + (r ? ' and ' + enCardinal(r) : ''); }
  for (const [size, word] of [[1e6, 'million'], [1e3, 'thousand']]) {
    if (n >= size) { const q = Math.floor(n / size), r = n % size; return enCardinal(q) + ' ' + word + (r ? ' ' + enCardinal(r) : ''); }
  }
  return String(n);
}
function enOrdinal(n) {
  n = Math.trunc(n);
  if (n < 20) return EN_ORD_ONES[n];
  if (n < 100) { const t = Math.floor(n / 10), r = n % 10; return r === 0 ? EN_TENS[t].replace('y', 'ieth') : EN_TENS[t] + ' ' + EN_ORD_ONES[r]; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return EN_ONES[h] + (r === 0 ? ' hundredth' : ' hundred and ' + enOrdinal(r)); }
  return String(n) + 'th';
}
function enDigits(s) {
  return [...s].filter((c) => c >= '0' && c <= '9').map((c) => EN_ONES[+c]).join(' ');
}
function numWord(s) {
  s = s.replace(/,/g, '');
  if (s.includes('.')) { const i = s.indexOf('.'); return enCardinal(parseInt(s.slice(0, i) || '0', 10)) + ' point ' + enDigits(s.slice(i + 1)); }
  return enCardinal(parseInt(s, 10));
}
function money(cur, amt) {
  const unit = String(cur).toLowerCase() === 'rm' ? 'ringgit' : 'dollars';
  const sub = unit === 'ringgit' ? 'sen' : 'cents';
  const a = amt.replace(/,/g, '');
  if (a.includes('.')) {
    const i = a.indexOf('.'), w = a.slice(0, i), f = a.slice(i + 1);
    const sen = parseInt((f + '00').slice(0, 2), 10);
    return enCardinal(parseInt(w || '0', 10)) + ' ' + unit + (sen ? ' and ' + enCardinal(sen) + ' ' + sub : '');
  }
  return enCardinal(parseInt(a, 10)) + ' ' + unit;
}
const sub = (re, fn, s, ci = false) => s.replace(new RegExp(re.source, ci ? 'gi' : 'g'), (...a) => {
  const m = a.slice(0, -2);
  return String(typeof fn === 'function' ? fn(m) : fn);
});
const esc = (s) => s.replace(/([.*+?^${}()|[\]\\/])/g, '\\$1');

function enNormalize(text) {
  const orig = String(text);
  let t = sub(/\s+/g, ' ', stripAccents(orig.replace(/’/g, "'")));
  t = sub(/\b(RM|USD|US\$)\s?(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)/i, (m) => money(m[1], m[2]), t, true);
  t = sub(/\$\s?(\d+(?:\.\d+)?)/, (m) => money('$', m[1]), t);
  t = sub(/(\d+(?:\.\d+)?)\s?%/, (m) => numWord(m[1]) + ' percent', t);
  t = sub(/\b(\d{1,2}):(\d{2})\s?(a\.m\.|p\.m\.|am|pm)?\b/i, (m) => {
    const h = parseInt(m[1], 10), mi = parseInt(m[2], 10);
    const sfx = (m[3] || '').toLowerCase().replace(/\./g, '');
    let w = enCardinal(h) + (mi ? ' ' + enCardinal(mi) : '');
    if (sfx === 'am') w += ' AM'; else if (sfx === 'pm') w += ' PM';
    return w;
  }, t, true);
  const dateOut = (d, mo, y) => {
    const month = EN_MONTHS[mo - 1];
    return 'the ' + enOrdinal(d) + ' of ' + month + (y ? ' ' + enCardinal(parseInt(y, 10)) : '');
  };
  t = sub(new RegExp('\\b(\\d{1,2})\\s+(' + EN_MONTH_RE + ')\\.?(?:\\s+(\\d{4}))?', 'i'),
    (m) => dateOut(parseInt(m[1], 10), EN_MONTH_ABBR[m[2].toLowerCase().slice(0, 3)] || EN_MONTHS.findIndex((x) => x.toLowerCase() === m[2].toLowerCase()) + 1, m[3]), t, true);
  t = sub(new RegExp('\\b(' + EN_MONTH_RE + ')\\.?\\s+(\\d{1,2})(?:\\s+(\\d{4}))?', 'i'),
    (m) => {
      const k = m[1].toLowerCase().slice(0, 3);
      const mo = EN_MONTH_ABBR[k] || EN_MONTHS.findIndex((x) => x.toLowerCase() === m[1].toLowerCase()) + 1;
      return dateOut(parseInt(m[2], 10), mo, m[3]);
    }, t, true);
  t = sub(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/, (m) => dateOut(parseInt(m[1], 10), parseInt(m[2], 10), m[3]), t);
  t = sub(/\b(\d+)(st|nd|rd|th)\b/i, (m) => enOrdinal(parseInt(m[1], 10)), t, true);
  t = sub(/\b(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\b/, (m) => numWord(m[1]) + ' to ' + numWord(m[2]), t);
  t = sub(/\b([A-Za-z])-(\d+)\b/, (m) => m[1] + ' ' + enDigits(m[2]), t);
  t = sub(/\b([A-Za-z])(\d+)\b/, (m) => m[0].length <= 4 ? m[1] + ' ' + enDigits(m[2]) : m[0], t);
  const DIGIT_CTX = '(?:code|otp|pin|number|no\\.?|account|phone|tel\\.?|unit|ref(?:erence)?|id)';
  t = sub(new RegExp('\\b(' + DIGIT_CTX + ')((?:\\s+(?!RM|USD|US\\$)[A-Za-z]+){0,3}\\s*:?\\s*)(?!RM|USD|US\\$)(\\d[\\d\\- ]*\\d|\\d)\\b(?![.,]\\d)', 'i'),
    (m) => m[1] + m[2] + enDigits(m[3].replace(/\D/g, '')), t, true);
  const UNITS_EN = [['km/h', 'kilometres per hour'], ['km', 'kilometres'], ['kg', 'kilograms'],
    ['cm', 'centimetres'], ['mm', 'millimetres'], ['ml', 'millilitres'], ['mg', 'milligrams']];
  for (const [u, w] of UNITS_EN) t = sub(new RegExp('(\\d+(?:\\.\\d+)?)\\s?' + esc(u) + '\\b', 'i'), (m) => numWord(m[1]) + ' ' + w, t, true);
  t = sub(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/, (m) => {
    const s = m[0].replace(/,/g, '');
    if (s.includes('.')) return numWord(s);
    if ((s.length > 1 && s[0] === '0') || s.length >= 8) return enDigits(s);
    return enCardinal(parseInt(s, 10));
  }, t);
  const ABBR_EN = [[/\bmr\./i, 'mister'], [/\bmrs\./i, 'missus'], [/\bdr\./i, 'doctor'],
    [/\bprof\./i, 'professor'], [/\bapprox\./i, 'approximately'], [/\bno\./i, 'number'],
    [/\btel\./i, 'telephone'], [/\bapt\./i, 'apartment']];
  for (const [pat, w] of ABBR_EN) t = sub(pat, w, t, true);
  t = t.replace(/&/g, ' and ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ');
  t = sub(/\s+/g, ' ', t).trim();
  t = sub(/\s+([,.!?;:…])/, '$1', t);
  if (orig.trimEnd().endsWith('.') && t && !'.!?…'.includes(t[t.length - 1])) t += '.';
  return t;
}
return {enCardinal, enDigits, enNormalize, enOrdinal, stripAccents};
});
__def('mod_ms_norm',function(){
// Malay text normaliser for kokoro-malay-bella. Line-for-line port of ms_norm.py.
// Regexes avoid the 'u' flag so \d, \w and \b are ASCII, matching Python's re.ASCII.

const ONES = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
const MONTHS = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos',
  'September', 'Oktober', 'November', 'Disember'];
const MONTH_ABBR = {
  jan: 1, feb: 2, mac: 3, mar: 3, apr: 4, mei: 5, may: 5, jun: 6,
  jul: 7, ogo: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, dis: 12, dec: 12,
};
const MONTH_RE = 'januari|january|jan|februari|february|feb|mac|march|mar|april|apr|mei|may|' +
  'jun|june|julai|july|jul|ogos|august|aug|september|sept|sep|oktober|october|okt|oct|' +
  'november|nov|disember|december|dis|dec';

const ABBR = [
  ['sdn. bhd.', 'sendirian berhad'], ['sdn bhd', 'sendirian berhad'],
  ['bhd.', 'berhad'], ['sdn.', 'sendirian'],
  ['dr.', 'doktor'], ['en.', 'encik'], ['pn.', 'puan'], ['cik.', 'cik'],
  ['tn.', 'tuan'], ['hj.', 'haji'], ['hjh.', 'hajah'], ['prof.', 'profesor'],
  ['jln.', 'jalan'], ['jln', 'jalan'], ['tmn.', 'taman'], ['tmn', 'taman'],
  ['kg.', 'kampung'], ['lrg.', 'lorong'],
  ['dll.', 'dan lain-lain'], ['dll', 'dan lain-lain'], ['dsb.', 'dan sebagainya'],
  ['spt.', 'seperti'], ['spt', 'seperti'], ['yg', 'yang'], ['dgn', 'dengan'],
  ['utk', 'untuk'], ['kpd', 'kepada'], ['drp', 'daripada'], ['sbb', 'sebab'],
  ['tlg', 'tolong'], ['tq', 'terima kasih'], ['tkasih', 'terima kasih'],
  ['lg', 'lagi'], ['jgn', 'jangan'], ['sy', 'saya'], ['x', 'tak'],
  ['no.', 'nombor'], ['tel.', 'telefon'], ['ptg', 'petang'], ['pg', 'pagi'],
];

const UNITS = [
  ['km/j', 'kilometer sejam'], ['km/h', 'kilometer sejam'],
  ['°c', 'darjah Celsius'], ['km', 'kilometer'], ['kg', 'kilogram'],
  ['cm', 'sentimeter'], ['mm', 'milimeter'], ['ml', 'mililiter'],
  ['mg', 'miligram'], ['g', 'gram'], ['m', 'meter'], ['l', 'liter'],
];

const DIGIT_CONTEXT = '(?:kod|otp|pin|nombor|no\\.?|akaun|telefon|tel\\.?|ic|tac)';
const NUM = '\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?';
const TIME_SFX = '(am|pm|a\\.m\\.|p\\.m\\.|pagi|petang|tengah hari|malam)';
const DIGITS = '0123456789';

function sub(pattern, repl, text, ci = false) {
  return text.replace(new RegExp(pattern, ci ? 'gi' : 'g'), repl);
}

// Wrap a Python-style callback: m(i) returns group i or ''.
function cb(fn) {
  return (...args) => {
    let n = args.length - 2;
    if (typeof args[n] !== 'number') n -= 1; // named groups object present
    const groups = args.slice(0, n);
    const m = (i) => groups[i] || '';
    return fn(m);
  };
}

function cardinal(n) {
  if (n < 10) return ONES[n];
  if (n === 10) return 'sepuluh';
  if (n === 11) return 'sebelas';
  if (n < 20) return ONES[n - 10] + ' belas';
  if (n < 100) {
    const t = Math.floor(n / 10), r = n % 10;
    return ONES[t] + ' puluh' + (r === 0 ? '' : ' ' + ONES[r]);
  }
  const scales = [[1e12, 'trilion', 'satu trilion'], [1e9, 'bilion', 'satu bilion'],
    [1e6, 'juta', 'satu juta'], [1000, 'ribu', 'seribu'], [100, 'ratus', 'seratus']];
  for (const [size, word, single] of scales) {
    if (n >= size) {
      const q = Math.floor(n / size), r = n % size;
      const head = q === 1 ? single : cardinal(q) + ' ' + word;
      return head + (r === 0 ? '' : ' ' + cardinal(r));
    }
  }
  throw new Error('cardinal ' + n);
}

function digits(s) {
  const out = [];
  for (const ch of s) {
    if (DIGITS.includes(ch)) out.push(ONES[+ch]);
    else if (ch === '+') out.push('tambah');
  }
  return out.join(' ');
}

function number(s) {
  s = s.replace(/,/g, '');
  const dot = s.indexOf('.');
  if (dot >= 0) {
    const whole = s.slice(0, dot), frac = s.slice(dot + 1);
    return cardinal(parseInt(whole || '0', 10)) + ' perpuluhan ' + digits(frac);
  }
  return cardinal(parseInt(s, 10));
}

function ordinal(n) {
  return n === 1 ? 'pertama' : 'ke' + cardinal(n);
}

function timeWords(h, m, suffix) {
  h = parseInt(h, 10); m = parseInt(m, 10);
  let part = '';
  if (suffix) {
    const sfx = suffix.toLowerCase().replace(/\./g, '');
    if (sfx === 'am') part = 'pagi';
    else if (sfx === 'pm') part = h === 12 ? 'tengah hari' : (h < 7 ? 'petang' : 'malam');
    else part = suffix;
  }
  const words = cardinal(h) + (m === 0 ? '' : ' ' + cardinal(m));
  return words + (part ? ' ' + part : '');
}

function stripAccents(text) {
  return text.normalize('NFD').replace(/\p{Mn}/gu, '').normalize('NFC');
}

const money = cb((m) => {
  const amount = m(2), scale = m(3);
  const unit = m(1).toLowerCase() === 'rm' ? 'ringgit' : 'dolar';
  if (scale) return number(amount) + ' ' + scale.toLowerCase() + ' ' + unit;
  const a = amount.replace(/,/g, '');
  const dot = a.indexOf('.');
  const whole = dot < 0 ? a : a.slice(0, dot);
  const frac = dot < 0 ? '' : a.slice(dot + 1);
  const wholeN = parseInt(whole || '0', 10);
  const sen = frac ? parseInt((frac + '00').slice(0, 2), 10) : 0;
  const parts = [];
  if (wholeN || !sen) parts.push(cardinal(wholeN) + ' ' + unit);
  if (sen) parts.push(cardinal(sen) + ' sen');
  return parts.join(' ');
});

const dateNum = cb((m) => {
  const d = parseInt(m(1), 10), mo = parseInt(m(2), 10), y = m(3);
  if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31)) return m(0);
  const yy = y.length === 4 ? parseInt(y, 10) : 2000 + parseInt(y, 10);
  return cardinal(d) + ' ' + MONTHS[mo - 1] + ' ' + cardinal(yy);
});

const dateWord = cb((m) => {
  const mo = MONTH_ABBR[m(2).toLowerCase().slice(0, 3)];
  let out = cardinal(parseInt(m(1), 10)) + ' ' + MONTHS[mo - 1];
  if (m(3)) out += ' ' + cardinal(parseInt(m(3), 10));
  return out;
});

const timeM = cb((m) => {
  const lead = m(1);
  return (lead ? lead : 'pukul ') + timeWords(m(2), m(3), m(4));
});

const numM = cb((m) => {
  const s = m(0);
  const plain = s.replace(/,/g, '');
  const isInt = [...plain].every((c) => DIGITS.includes(c));
  if ((plain.length > 1 && plain[0] === '0' && !plain.includes('.')) || (isInt && plain.length >= 8)) {
    return digits(plain);
  }
  return number(s);
});

function esc(s) {
  return s.replace(/([.*+?^${}()|[\]\\/])/g, '\\$1');
}

function normalize(text) {
  let t = stripAccents(text);
  t = t.replace(/’/g, "'").replace(/‘/g, "'").replace(/“/g, '"').replace(/”/g, '"');
  t = t.replace(/–/g, '-').replace(/—/g, ' — ');
  t = t.replace(/[\u00a0\u1680\u2000-\u200b\u2028\u2029\u202f\u205f\u3000\ufeff\t\r\n\f\v]/g, ' ');

  t = sub('\\+?\\b6?0\\d{1,2}[- ]?\\d{3,4}[- ]?\\d{3,4}\\b', cb((m) => ' ' + digits(m(0)) + ' '), t);
  t = sub('\\b\\d{6}-\\d{2}-\\d{4}\\b', cb((m) => ' ' + digits(m(0)) + ' '), t);
  t = sub('\\b(' + DIGIT_CONTEXT + ')((?:\\s+(?!RM|USD|US\\$)[A-Za-z]+){0,3}\\s*:?\\s*)(?!RM|USD|US\\$)(\\d[\\d\\- ]*\\d|\\d)\\b(?![.,]\\d)',
    cb((m) => m(1) + m(2) + digits(m(3))), t, true);

  t = sub('\\b(RM|USD|US\\$)\\s?(' + NUM + ')(?:\\s?(juta|bilion|ribu|trilion)\\b)?', money, t, true);
  t = sub('(\\$)\\s?(' + NUM + ')(?:\\s?(juta|bilion|ribu|trilion)\\b)?', money, t, true);

  t = sub('(' + NUM + ')\\s?%', cb((m) => number(m(1)) + ' peratus'), t);

  t = sub('\\b(\\d{1,2})[/-](\\d{1,2})[/-](\\d{4}|\\d{2})\\b', dateNum, t);
  t = sub('\\b(\\d{1,2})\\s+(' + MONTH_RE + ')\\.?(?:\\s+(\\d{4}))?\\b', dateWord, t, true);

  t = sub('(\\b(?:pukul|jam)\\s+)?\\b(\\d{1,2}):(\\d{2})\\s?' + TIME_SFX + '?', timeM, t, true);
  t = sub('(\\b(?:pukul|jam)\\s+)\\b(\\d{1,2})\\.(\\d{2})\\s?' + TIME_SFX + '?', timeM, t, true);
  t = sub('()\\b(\\d{1,2})\\.(\\d{2})\\s?' + TIME_SFX, timeM, t, true);
  t = sub('(\\b(?:pukul|jam)\\s+)?\\b(\\d{1,2})\\s?(am|pm|a\\.m\\.|p\\.m\\.)(?=\\W|$)',
    cb((m) => (m(1) || 'pukul ') + timeWords(m(2), 0, m(3))), t, true);

  t = sub('\\bke-?(\\d+)\\b', cb((m) => ordinal(parseInt(m(1), 10))), t, true);
  t = sub('\\b(' + NUM + ')\\s?-\\s?(' + NUM + ')\\b',
    cb((m) => number(m(1)) + ' hingga ' + number(m(2))), t);

  for (const [u, w] of UNITS) {
    t = sub('(\\d)\\s?' + esc(u) + '(?![a-zA-Z])', cb((m) => m(1) + ' ' + w), t, true);
  }

  t = sub(NUM, numM, t);

  const abbr = ABBR.slice().sort((a, b) => b[0].length - a[0].length);
  for (const [a, w] of abbr) {
    const pat = '(?<![\\w.])' + esc(a) + (a.endsWith('.') ? '(?!\\w)' : '(?![\\w.])');
    t = sub(pat, () => w, t, true);
  }

  t = t.split('&').join(' dan ').split('+').join(' tambah ').split('=').join(' sama dengan ')
    .split('%').join(' peratus ');

  t = sub('\\s+', ' ', t).trim();
  t = sub('\\s+([,.!?;:…])', '$1', t);
  if (/\.$/.test(text.replace(/\s+$/, '')) && t && !'.!?…'.includes(t[t.length - 1])) t += '.';
  return t;
}

return {cardinal, digits, normalize, number};
});
__def('mod_tamil',function(){
// Tamil script -> Malaysian-chat romanization (rides LANG_MS).
// Port of tamil_layer.py (Yashini/Yogeshan frontends).
const tamilWords=["aa","aachu","aama","aanathum","ah","aiyo","akka","ama","amma","anda","andha","anna","appa","avaluku","avan","da","dei","di","edu","eduthen","eduttuttu","ellam","enakku","enga","enna","ennachu","epdi","eppadi","illa","inniki","innikku","innum","ippo","irukka","irukkara","irukkattum","irukkinga","irukkingala","irukkingga","irukku","jaasthi","kadai","kelu","konjam","kovam","kovil","ku","kudai","kudu","macha","machan","mazhai","mokka","moonu","mudiyala","mudiyuthu","na","naal","naalaikku","naan","nalla","nan","nandri","nanri","nee","nimisham","onnu","paakalam","paaru","paavam","padam","panna","pannatheenga","panninathuku","panninen","pannitom","pannu","pannunga","pannuren","panra","panradu","panrathu","paru","peiyuthu","podu","podum","poga","poitta","poo","poolam","poorom","poren","poru","rendu","romba","roti","saapadu","saapten","sappadu","sari","seekiram","sema","seri","sikkiram","sollu","sollunga","sonnanga","sonnathu","tambi","tenggs","thambi","thangachi","thanni","theriyala","theriyathu","theriyuma","thosai","unakku","unga","va","vaa","vaanga","vaangu","vaaren","vachukonga","vanakkam","vanthuchu","vanthuttan","varala","varen","vechae","veedu","veetla","velai","virumbureengala","vittukku","yaarukkum"];

const V = { 'அ':'a','ஆ':'a','இ':'i','ஈ':'i','உ':'u','ஊ':'u','எ':'e','ஏ':'e','ஐ':'ai','ஒ':'o','ஓ':'o','ஔ':'au' };
const S = { 'ா':'a','ி':'i','ீ':'i','ு':'u','ூ':'u','ெ':'e','ே':'e','ை':'ai','ொ':'o','ோ':'o','ௌ':'au' };
const VIRAMA = '்';
const C = {
  'க':['k','g'],'ங':['ng','ng'],'ச':['s','s'],'ஞ':['ny','ny'],'ட':['t','d'],'ண':['n','n'],
  'த':['t','d'],'ந':['n','n'],'ப':['p','b'],'ம':['m','m'],'ய':['y','y'],'ர':['r','r'],
  'ல':['l','l'],'வ':['v','v'],'ழ':['l','l'],'ள':['l','l'],'ற':['r','r'],'ன':['n','n'],
  'ஜ':['j','j'],'ஷ':['sh','sh'],'ஸ':['s','s'],'ஹ':['h','h'],
};
const NASAL = new Set(['ங','ஞ','ண','ந','ம','ன']);

function syllables(w) {
  const out = [];
  let i = 0;
  while (i < w.length) {
    const ch = w[i];
    if (Object.hasOwn(V, ch)) { out.push([null, V[ch]]); i++; continue; }
    if (ch === 'ஃ') { out.push(['h_', '']); i++; continue; }
    if (Object.hasOwn(C, ch)) {
      const nxt = i + 1 < w.length ? w[i + 1] : '';
      if (nxt === VIRAMA) { out.push([ch, '']); i += 2; }
      else if (Object.hasOwn(S, nxt)) { out.push([ch, S[nxt]]); i += 2; }
      else { out.push([ch, 'a']); i++; }
      continue;
    }
    i++;
  }
  return out;
}

function romanizeWord(w) {
  const syl = syllables(w);
  const res = [];
  for (let j = 0; j < syl.length; j++) {
    const [c, v] = syl[j];
    if (c === null) { res.push(v); continue; }
    if (c === 'h_') { res.push('h'); continue; }
    const prev = j ? syl[j - 1] : null;
    const [prevC, prevV] = prev || [null, null];
    const geminate = prev !== null && prevC === c && prevV === '';
    if (c === 'ற' && geminate) { res[res.length - 1] = 't'; res.push('r' + v); continue; }
    if (c === 'ச' && geminate) { res[res.length - 1] = ''; res.push('ch' + v); continue; }
    if (c === 'ச' && prevC === 'ஞ' && prevV === '') { res[res.length - 1] = 'n'; res.push('j' + v); continue; }
    if (geminate) { res.push(C[c][0] + v); continue; }
    const nxt = j + 1 < syl.length ? syl[j + 1] : [null, null];
    if (v === '' && nxt[0] === c) { res.push(C[c][0]); continue; }
    const soft = prev !== null && (prevV !== '' || NASAL.has(prevC));
    res.push(C[c][soft ? 1 : 0] + v);
  }
  return res.join('');
}

function romanize(text) {
  return String(text).replace(/[\u0B80-\u0BFF]+/g, (m) => romanizeWord(m));
}

const TAMIL_WORDS = new Set(tamilWords);
return {TAMIL_WORDS, romanize, romanizeWord};
});
__def('mod_local_layer',function(){
// Inference-time Malaysian/Singlish phoneme layer on rojak G2P output ids
// (v1.1 vocab). Fixed rule order, matching local_layer.py exactly.
const vocab={";":1,":":2,",":3,".":4,"!":5,"?":6,"/":7,"—":9,"…":10,"\"":11,"(":12,")":13,"“":14,"”":15," ":16,"̃":17,"ʣ":18,"ʥ":19,"ʦ":20,"ʨ":21,"ᵝ":22,"ㄓ":23,"A":24,"I":25,"ㄅ":30,"O":31,"ㄆ":32,"Q":33,"R":34,"S":35,"T":36,"ㄇ":37,"ㄈ":38,"W":39,"ㄉ":40,"Y":41,"ᵊ":42,"a":43,"b":44,"c":45,"d":46,"e":47,"f":48,"ㄊ":49,"h":50,"i":51,"j":52,"k":53,"l":54,"m":55,"n":56,"o":57,"p":58,"q":59,"r":60,"s":61,"t":62,"u":63,"v":64,"w":65,"x":66,"y":67,"z":68,"ɑ":69,"ɐ":70,"ɒ":71,"æ":72,"ㄋ":73,"ㄌ":74,"β":75,"ɔ":76,"ɕ":77,"ç":78,"ㄍ":79,"ɖ":80,"ð":81,"ʤ":82,"ə":83,"ㄎ":84,"ㄦ":85,"ɛ":86,"ɜ":87,"ㄏ":88,"ㄐ":89,"ɟ":90,"ㄑ":91,"ɡ":92,"ㄒ":93,"ㄔ":94,"ㄕ":95,"ㄗ":96,"ㄘ":97,"ㄙ":98,"月":99,"ㄚ":100,"ɨ":101,"ɪ":102,"ʝ":103,"ㄛ":104,"ㄝ":105,"ㄞ":106,"ㄟ":107,"ㄠ":108,"ㄡ":109,"ɯ":110,"ɰ":111,"ŋ":112,"ɳ":113,"ɲ":114,"ɴ":115,"ø":116,"ㄢ":117,"ɸ":118,"θ":119,"œ":120,"ㄣ":121,"ㄤ":122,"ɹ":123,"ㄥ":124,"ɾ":125,"ㄖ":126,"ㄧ":127,"ʁ":128,"ɽ":129,"ʂ":130,"ʃ":131,"ʈ":132,"ʧ":133,"ㄨ":134,"ʊ":135,"ʋ":136,"ㄩ":137,"ʌ":138,"ɣ":139,"ㄜ":140,"ㄭ":141,"χ":142,"ʎ":143,"十":144,"压":145,"言":146,"ʒ":147,"ʔ":148,"阳":149,"要":150,"阴":151,"应":152,"用":153,"又":154,"中":155,"ˈ":156,"ˌ":157,"ː":158,"穵":159,"外":160,"万":161,"ʰ":162,"王":163,"ʲ":164,"为":165,"文":166,"瓮":167,"我":168,"3":169,"5":170,"1":171,"2":172,"4":173,"元":175,"云":176,"ᵻ":177};

const I = (c) => vocab[c];
const ZH = 3, EN = 1, MS = 2;
const VOW = new Set([...'aeiouɑɐɒæɔəɛɜɪʊʌᵻAIOQWYᵊɨ'].map(I));
const STRESS = new Set([...'ˈˌː'].map(I));
const EN_SUB = {
  th: { θ: 't', ð: 'd' },
  flap: { T: 't', ɾ: 't' },
  mono: { A: 'e', O: 'o' },
  ae: { æ: 'ɛ' },
  strut: { ʌ: 'a', ɑ: 'a' },
};
const ZH_ENG = { ㄥ: 'ㄣ', 应: '阴' };
const ALL = ['zh_deretro', 'zh_eng', 'en_nonrhotic', 'en_th', 'en_flap', 'en_mono', 'en_ae', 'en_strut'];

function localize(idsIn, langIn, rules = ALL) {
  let ids = Array.from(idsIn);
  let lg = Array.from(langIn);
  const sub = (table, lang) => {
    const tab = new Map(Object.entries(table).map(([a, b]) => [I(a), I(b)]));
    for (let i = 0; i < ids.length; i++) if (lg[i] === lang && tab.has(ids[i])) ids[i] = tab.get(ids[i]);
  };
  if (rules.includes('zh_deretro')) {
    const tab = new Map([[I('ㄓ'), I('ㄗ')], [I('ㄔ'), I('ㄘ')], [I('ㄕ'), I('ㄙ')]]);
    const snap = ids.slice();
    for (let i = 0; i < snap.length; i++) {
      if (lg[i] === ZH && tab.has(snap[i])) {
        ids[i] = tab.get(snap[i]);
        if (i + 1 < ids.length && ids[i + 1] === I('十')) ids[i + 1] = I('ㄭ');
      }
    }
  }
  if (rules.includes('zh_eng')) sub(ZH_ENG, ZH);
  for (const k of ['th', 'flap', 'mono', 'ae', 'strut']) {
    if (rules.includes('en_' + k)) sub(EN_SUB[k], EN);
  }
  if (rules.includes('en_nonrhotic')) {
    const o = [], ol = [];
    for (let i = 0; i < ids.length; i++) {
      const t = ids[i];
      if (lg[i] === EN && t === I('ɹ')) {
        let j = o.length - 1;
        while (j >= 0 && STRESS.has(o[j])) j--;
        let k = i + 1;
        while (k < ids.length && STRESS.has(ids[k])) k++;
        if (j >= 0 && VOW.has(o[j]) && !(k < ids.length && VOW.has(ids[k]))) continue;
      }
      o.push(t); ol.push(lg[i]);
    }
    ids = o; lg = ol;
  }
  return [ids, lg];
}

function tokenToId(ch) {
  return Object.hasOwn(vocab, ch) ? vocab[ch] : undefined;
}
return {ALL, ZH, localize, tokenToId, vocab};
});
__def('mod_ms_g2p',function(){
// Malay G2P for Kuih TTS. Line-for-line port of vendor/ms_g2p.py
// (same Kokoro alphabet, Kuih config: stress=false, r='r', diph='glide', final_a='a').
//
//   import { G2P, loadG2P } from './ms_g2p.js';
//   const g2p = await loadG2P('./g2p/');          // browser: fetches the JSON lexicons
//   const ph = g2p.phonemize('Selamat pagi');
//   const ids = g2p.tokens(ph);                    // [0, ..., 0]

const LETTERS = {
  a: 'ˈA', b: 'bˈi', c: 'sˈi', d: 'dˈi', e: 'ˈi', f: 'ˈɛf', g: 'ʤˈi',
  h: 'ˈAʧ', i: 'ˈI', j: 'ʤˈA', k: 'kˈA', l: 'ˈɛl', m: 'ˈɛm', n: 'ˈɛn',
  o: 'ˈO', p: 'pˈi', q: 'kjˈu', r: 'ˈɑr', s: 'ˈɛs', t: 'tˈi', u: 'jˈu',
  v: 'vˈi', w: 'dˈʌbəljˌu', x: 'ˈɛks', y: 'wˈI', z: 'zˈɛd',
};

const FUNCTION_WORDS = new Set([
  'di', 'ke', 'dari', 'daripada', 'yang', 'dan', 'atau', 'untuk', 'dengan', 'pada',
  'kepada', 'akan', 'pun', 'lah', 'kah', 'tah', 'si', 'sang', 'para', 'oleh', 'bagi',
  'ia', 'nya', 'ini', 'itu', 'tu', 'ni', 'je', 'la', 'kan', 'tak',
]);

const PREFIX_OUTER = [
  ['meng', ['', 'k']], ['meny', ['s']], ['mem', ['', 'p']], ['men', ['', 't']], ['me', ['']],
  ['peng', ['', 'k']], ['peny', ['s']], ['pem', ['', 'p']], ['pen', ['', 't']],
  ['per', ['']], ['pel', ['']], ['pe', ['']],
  ['ber', ['']], ['bel', ['']], ['be', ['']], ['ter', ['']], ['te', ['']],
  ['di', ['']], ['ke', ['']], ['se', ['']],
];
const PREFIX_INNER = ['per', 'ber', 'ter', 'ke', 'se', 'pe'];
const SUF_DERIV = ['kan', 'an', 'i'];
const SUF_ENCL = ['nya', 'lah', 'kah', 'tah', 'ku', 'mu'];
const SUFFIX_STRINGS = new Set(['']);
for (const d of ['', ...SUF_DERIV]) for (const e of ['', ...SUF_ENCL]) SUFFIX_STRINGS.add(d + e);

const VOWEL_LETTERS = 'aeéiou';
const NUCLEI = new Set('aeəiouAIOWY');
const SINGLE = {
  a: 'a', 'é': 'e', e: 'ə', i: 'i', o: 'o', u: 'u',
  b: 'b', c: 'ʧ', d: 'd', f: 'f', g: 'ɡ', h: 'h', j: 'ʤ', k: 'k',
  l: 'l', m: 'm', n: 'n', p: 'p', q: 'k', s: 's', t: 't', v: 'v',
  w: 'w', y: 'j', z: 'z',
};
const DIGRAPHS = {
  ng: 'ŋ', ny: 'ɲ', sy: 'ʃ', sh: 'ʃ', kh: 'x', gh: 'ɣ', ch: 'ʧ',
  th: 't', dh: 'd', ph: 'f', dz: 'z',
};
const DIPHTHONGS = { ai: ['aj', 'I'], au: ['aw', 'W'], oi: ['oj', 'Y'], 'éi': ['ej', 'A'] };
const PUNCT = ',.!?;:…—';
const TOKEN_RE = /[A-Za-zé']+|[,.!?;:…—]/g;

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isVowelLetter = (c) => c !== '' && VOWEL_LETTERS.includes(c);

function stripAccents(text) {
  return text.normalize('NFD').replace(/\p{Mn}/gu, '').normalize('NFC');
}

class G2P {
  constructor({ vocab, lexE = {}, lexX = {}, lexEn = {} }, { stress = true, r = 'r', diph = 'glide' } = {}) {
    this.vocab = vocab;
    this.lexE = lexE;
    this.lexX = lexX;
    this.lexEn = lexEn;
    this.stress = stress;
    this.r = r;
    this.diph = diph === 'glide' ? 0 : 1;
  }

  *_prefixSplits(w) {
    yield ['', w, 0];
    for (const [p, restores] of PREFIX_OUTER) {
      if (!w.startsWith(p) || w.length <= p.length) continue;
      const rest = w.slice(p.length);
      for (const rs of restores) {
        yield [p, rs + rest, rs.length];
        if (rs === '') {
          for (const q of PREFIX_INNER) {
            if (rest.startsWith(q) && rest.length > q.length) yield [p + q, rest.slice(q.length), 0];
          }
        }
      }
    }
  }

  _decompose(w) {
    let best = null;
    let bestFree = null;
    const better = (c, b) => b === null || c[0] > b[0] || (c[0] === b[0] && c[1] > b[1]);
    for (const encl of ['', ...SUF_ENCL]) {
      if (encl && !w.endsWith(encl)) continue;
      const w1 = w.slice(0, w.length - encl.length);
      for (const der of ['', ...SUF_DERIV]) {
        if (der && !w1.endsWith(der)) continue;
        const w2 = w1.slice(0, w1.length - der.length);
        const suffix = der + encl;
        for (const [prefix, root, drop] of this._prefixSplits(w2)) {
          if (root.length < 2) continue;
          const nAff = prefix.length + suffix.length;
          const cand = [root.length, -nAff, prefix, root, drop, suffix];
          if (has(this.lexE, root)) {
            if (better(cand, best)) best = cand;
          } else if (!root.includes('e') && prefix &&
                     [...root].filter((c) => VOWEL_LETTERS.includes(c)).length >= 2) {
            if (better(cand, bestFree)) bestFree = cand;
          }
        }
      }
    }
    const pick = best || bestFree;
    if (pick === null) return null;
    const [, , prefix, root, drop, suffix] = pick;
    const spelled = has(this.lexE, root) ? this.lexE[root] : root;
    return prefix + spelled.slice(drop) + suffix;
  }

  static _heuristic(w) {
    const idx = [];
    for (let i = 0; i < w.length; i++) if (VOWEL_LETTERS.includes(w[i])) idx.push(i);
    if (!idx.length) return w;
    const last = idx[idx.length - 1];
    const chars = [...w];
    if (w[last] === 'e') {
      const coda = w.slice(last + 1);
      if (coda === '' || (!'mnr'.includes(coda[coda.length - 1]) && coda !== 'ng')) chars[last] = 'é';
    }
    return chars.join('');
  }

  respell(w) {
    if (!w.includes('e')) return w;
    if (has(this.lexE, w)) return this.lexE[w];
    const d = this._decompose(w);
    if (d !== null) return d;
    return G2P._heuristic(w);
  }

  _letters(s) {
    const out = [];
    const n = s.length;
    let i = 0;
    while (i < n) {
      const c = s[i];
      const two = s.slice(i, i + 2);
      if ('aoé'.includes(c) && has(DIPHTHONGS, two) && SUFFIX_STRINGS.has(s.slice(i + 2))) {
        const ph = DIPHTHONGS[two][this.diph];
        G2P._pushVowel(out, ph[0]);
        out.push(...ph.slice(1));
        i += 2;
        continue;
      }
      if (has(DIGRAPHS, two)) {
        out.push(DIGRAPHS[two]);
        i += 2;
        continue;
      }
      if (c === "'") {
        if (out.length && i + 1 < n) out.push('ʔ');
        i += 1;
        continue;
      }
      if (c === 'k') {
        const prevVowel = i > 0 && isVowelLetter(s[i - 1]);
        const nxt = i + 1 < n ? s[i + 1] : '';
        if (prevVowel && (nxt === '' || (!isVowelLetter(nxt) && !"srl'".includes(nxt)))) out.push('ʔ');
        else out.push('k');
        i += 1;
        continue;
      }
      if (c === 'x') {
        if (i === 0) out.push('z');
        else out.push('k', 's');
        i += 1;
        continue;
      }
      if (c === 'r') {
        out.push(this.r);
        i += 1;
        continue;
      }
      if (!has(SINGLE, c)) {
        i += 1;
        continue;
      }
      const ph = SINGLE[c];
      if (VOWEL_LETTERS.includes(c)) G2P._pushVowel(out, ph);
      else out.push(ph);
      i += 1;
    }
    return out;
  }

  static _pushVowel(out, v) {
    const last = out.length ? out[out.length - 1] : '';
    if (last && NUCLEI.has(last) && (last === 'ə' || last === v)) out.push('ʔ');
    out.push(v);
  }

  _stress(ph, w) {
    if (!this.stress || FUNCTION_WORDS.has(w)) return ph;
    const nuc = [];
    ph.forEach((p, i) => { if (NUCLEI.has(p)) nuc.push(i); });
    if (!nuc.length) return ph;
    let k = nuc.length >= 2 ? nuc[nuc.length - 2] : nuc[nuc.length - 1];
    if (nuc.length >= 2 && ph[k] === 'ə') k = nuc[nuc.length - 1];
    return [...ph.slice(0, k), 'ˈ', ...ph.slice(k)];
  }

  word(tok) {
    if (tok.length >= 2 && isUpper(tok) && /^[A-Za-zé]+$/.test(tok) && !has(this.lexX, tok.toLowerCase())) {
      return [...tok.toLowerCase()].filter((c) => has(LETTERS, c)).map((c) => LETTERS[c]).join(' ');
    }
    const w = tok.toLowerCase().replace(/^'+|'+$/g, '');
    if (!w) return '';
    if (has(this.lexX, w)) return this.lexX[w];
    if (has(this.lexEn, w)) return this.lexEn[w];
    return this._stress(this._letters(this.respell(w)), w).join('');
  }

  phonemize(text) {
    text = stripAccents(text).split('-').join(' ');
    let out = '';
    for (const tok of text.match(TOKEN_RE) || []) {
      if (PUNCT.includes(tok)) {
        out = out.replace(/ +$/, '') + tok + ' ';
        continue;
      }
      const ph = this.word(tok);
      if (ph) out += ph + ' ';
    }
    return out.trim();
  }

  tokens(phonemes) {
    const ids = [0];
    for (const c of phonemes) if (has(this.vocab, c)) ids.push(this.vocab[c]);
    ids.push(0);
    return ids;
  }
}

// Python str.isupper(): at least one cased character and no lowercase ones.
function isUpper(s) {
  return s !== s.toLowerCase() && s === s.toUpperCase();
}

function chunk(phonemes, limit = 510) {
  const out = [];
  let rest = phonemes.trim();
  while (rest.length > limit) {
    let cut = -1;
    for (const marks of ['.!?…', ';:—', ',', ' ']) {
      for (let j = limit - 1; j > Math.floor(limit / 3); j--) {
        if (marks.includes(rest[j])) { cut = j + 1; break; }
      }
      if (cut > 0) break;
    }
    if (cut <= 0) cut = limit;
    out.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) out.push(rest);
  return out;
}

async function loadG2P(base = './', opts = {}) {
  const get = async (name, optional = false) => {
    const r = await fetch(base + name);
    if (!r.ok) {
      if (optional) return {};
      throw new Error(`failed to load ${name}: ${r.status}`);
    }
    return r.json();
  };
  const [vocab, lexE, lexX, lexEn] = await Promise.all([
    get('vocab.json'), get('lexicon_e.json'), get('lexicon_exceptions.json', true), get('lexicon_en.json', true),
  ]);
  return new G2P({ vocab, lexE, lexX, lexEn }, opts);
}
return {G2P, chunk, loadG2P, stripAccents};
});
__def('mod_en',function(){
// English G2P for Kuih TTS (US / misaki alphabet), stdlib JS only.
//
// Port of the single-word paths of misaki.en.G2P(british=False, fallback=None)
// (Apache-2.0, https://github.com/hexgrad/misaki):
//   - grown gold/silver lexicons from us_gold.json + us_silver.json
//   - Lexicon special cases, POS lookup, stress rules and -s/-ed/-ing stemming
//   - LINK_REGEX bracket overrides: [word](/phonemes/)
//   - rule-based letter-to-sound OOV fallback (no spaCy / num2words / regex pkg)
//
// Usage:
//   import { createEnG2P } from './g2p/en.js';
//   const en = createEnG2P();
//   en.known('running');                        // true
//   en.phonemize('hello');                      // { phonemes: 'həlˈO', tokens: [...] }
//   en.phonemize('[shopee](/ʃˈɑpi/)');         // override
//
// Lexicon asset built by scripts/build-en-lexicon.py.

const lexiconData=__K.data.enLexicon;

const LINK_REGEX = /\[([^\]]+)\]\(([^)]*)\)/g;
const US_VOCAB = new Set('AIOWYbdfhijklmnpstuvwzæðŋɑɔəɛɜɡɪɹɾʃʊʌʒʤʧˈˌθᵊᵻʔ');

const PRIMARY = 'ˈ';
const SECONDARY = 'ˌ';
const STRESSES = 'ˌˈ';
const VOWELS = new Set('AIOQWYaiuæɑɒɔəɛɜɪʊʌᵻ');
const US_TAUS = new Set('AIOWYiuæɑəɛɪɹʊʌ');
const PUNCTS = new Set(';:,.!?—…"“”');
const SYMBOLS = { '%': 'percent', '&': 'and', '+': 'plus', '@': 'at' };
const ADD_SYMBOLS = { '.': 'dot', '/': 'slash' };
const ASCII_LETTER_RE = /^[A-Za-z]+$/;

function isAlpha(c) {
  return typeof c === 'string' && ASCII_LETTER_RE.test(c);
}
function hasLexiconOrds(word) {
  for (let i = 0; i < word.length; i++) {
    const o = word.charCodeAt(i);
    if (o === 39 || o === 45 || (o >= 65 && o <= 90) || (o >= 97 && o <= 122)) continue;
    return false;
  }
  return true;
}
function capOfLower(lower) {
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
function hasStress(ps) {
  return ps.includes(PRIMARY) || ps.includes(SECONDARY);
}
function hasVowel(ps) {
  for (const c of ps) if (VOWELS.has(c)) return true;
  return false;
}
// misaki.en.apply_stress
function restress(ps) {
  const ips = [...ps].map((p, i) => [i, p]);
  const stresses = new Map();
  for (let i = 0; i < ips.length; i++) {
    if (!STRESSES.includes(ips[i][1])) continue;
    for (let j = i; j < ips.length; j++) {
      if (VOWELS.has(ips[j][1])) { stresses.set(i, j - 0.5); break; }
    }
  }
  return ips
    .map(([i, p], k) => (stresses.has(k) ? [stresses.get(k), p] : [i, p]))
    .sort((a, b) => a[0] - b[0])
    .map((x) => x[1])
    .join('');
}

function applyStress(ps, stress) {
  if (ps == null || stress == null) return ps;
  if (stress < -1) return ps.replaceAll(PRIMARY, '').replaceAll(SECONDARY, '');
  if (stress === -1 || ((stress === 0 || stress === -0.5) && ps.includes(PRIMARY))) {
    return ps.replaceAll(SECONDARY, '').replaceAll(PRIMARY, SECONDARY);
  }
  if ((stress === 0 || stress === 0.5 || stress === 1) && !hasStress(ps)) {
    if (!hasVowel(ps)) return ps;
    return restress(SECONDARY + ps);
  }
  if (stress >= 1 && !ps.includes(PRIMARY) && ps.includes(SECONDARY)) {
    return ps.replaceAll(SECONDARY, PRIMARY);
  }
  if (stress > 1 && !hasStress(ps)) {
    if (!hasVowel(ps)) return ps;
    return restress(PRIMARY + ps);
  }
  return ps;
}

// misaki.en.Lexicon.grow_dictionary: add case variants of dictionary keys
function growDictionary(src) {
  const out = Object.create(null);
  for (const k of Object.keys(src)) {
    if (k.length < 2) continue;
    const lower = k.toLowerCase();
    if (k === lower) {
      const cap = capOfLower(lower);
      if (k !== cap) out[cap] = src[k];
    } else if (k === capOfLower(lower)) {
      out[lower] = src[k];
    }
  }
  return Object.assign(out, src);
}

function parentTag(tag) {
  if (tag == null) return tag;
  if (tag.startsWith('VB')) return 'VERB';
  if (tag.startsWith('NN')) return 'NOUN';
  if (tag.startsWith('ADV') || tag.startsWith('RB')) return 'ADV';
  if (tag.startsWith('ADJ') || tag.startsWith('JJ')) return 'ADJ';
  return tag;
}

const SIBILANT = new Set('szʃʒʧʤ');
const VOICED_END = new Set('bdɡvzðʒʤlmnrɹ');

// ---------------------------------------------------------------------------
// Rule-based OOV letter-to-sound fallback (US_VOCAB alphabet + stress marks)
// ---------------------------------------------------------------------------
const LONG_VOWEL = { a: 'A', e: 'i', i: 'I', o: 'O', u: 'u', y: 'I' };
const SHORT_VOWEL = { a: 'æ', e: 'ɛ', i: 'ɪ', o: 'ɑ', u: 'ʌ', y: 'ɪ' };
const CONS = {
  b: 'b', d: 'd', f: 'f', h: 'h', j: 'ʤ', k: 'k', l: 'l', m: 'm', n: 'n',
  p: 'p', r: 'ɹ', t: 't', v: 'v', w: 'w', z: 'z',
};
const LETTER_NAMES = {
  a: 'ˈA', b: 'bˈi', c: 'sˈi', d: 'dˈi', e: 'ˈi', f: 'ˈɛf', g: 'ʤˈi',
  h: 'ˈAʧ', i: 'ˈI', j: 'ʤˈA', k: 'kˈA', l: 'ˈɛl', m: 'ˈɛm', n: 'ˈɛn',
  o: 'ˈO', p: 'pˈi', q: 'kjˈu', r: 'ˈɑɹ', s: 'ˈɛs', t: 'tˈi', u: 'jˈu',
  v: 'vˈi', w: 'dˈʌbəljˌu', x: 'ˈɛks', y: 'wˈI', z: 'zˈɛd',
};
const TH_VOICED = /^(?:the|this|that|these|those|they|them|their|then|there|thus|though|with|mother|father|brother|other|another|either|neither|weather|together|smooth)$/i;

function charIn(chars, ch) {
  return !!ch && chars.includes(ch);
}
function emit(parts, ph, group, isVowel = false) {
  if (!ph) return;
  parts.push({ ph, g: group, vowel: isVowel });
}
function prevPh(parts) {
  return parts.length ? parts[parts.length - 1].ph : '';
}
function lastChar(s) {
  return s ? s[s.length - 1] : '';
}

function ltsFallback(raw) {
  const w = raw.replace(/[‘’]/g, "'");
  const lower = w.toLowerCase();
  if (!lower) return '';

  // Acronym / single letter: spell out (mirrors misaki's get_NNP letter naming).
  if (lower.length <= 4 && /^[a-z]+$/.test(lower) && w === w.toUpperCase() && lower.length > 1) {
    return [...lower].map((c) => LETTER_NAMES[c].replaceAll(SECONDARY, '')).join('').replace(/(?<=.)ˈ/g, '');
  }
  if (lower.length === 1 && /^[a-z]$/.test(lower)) return LETTER_NAMES[lower].replaceAll(SECONDARY, '');

  // Possessive / contractions.
  if (lower.endsWith("'s")) return ltsFallback(lower.slice(0, -2)) + (afterSibilantOrVoiced(lower.slice(0, -2)) ? 'ᵻz' : 's');
  if (lower.endsWith("'")) return ltsFallback(lower.slice(0, -1));
  if (lower.endsWith("n't")) return ltsFallback(lower.slice(0, -3)) + 'nt';
  if (lower.endsWith("'re")) return ltsFallback(lower.slice(0, -3)) + 'ɹ';
  if (lower.endsWith("'ve")) return ltsFallback(lower.slice(0, -3)) + 'v';
  if (lower.endsWith("'ll")) return ltsFallback(lower.slice(0, -3)) + 'l';
  if (lower.endsWith("'d")) return ltsFallback(lower.slice(0, -2)) + 'd';
  if (lower.endsWith("'m")) return ltsFallback(lower.slice(0, -2)) + 'm';

  // Only keep ASCII letters for the letter-to-sound scan.
  const s = lower.replace(/[^a-z]/g, '');
  if (!s) return lower;

  // Count vowel groups (y counts as a vowel except word-initially).
  const groups = [];
  let g = -1;
  let inVowel = false;
  for (let i = 0; i < s.length; i++) {
    const v = 'aeiou'.includes(s[i]) || (s[i] === 'y' && i > 0);
    if (v && !inVowel) { g++; inVowel = true; }
    if (!v) inVowel = false;
    groups[i] = g;
  }
  const G = g + 1;
  const parts = [];
  let i = 0;
  const silentE = G > 1 && s.endsWith('e') && !/[aeiou]/.test(s[s.length - 2]);

  while (i < s.length) {
    const grp = Math.max(0, groups[i]);
    const rest = s.slice(i);
    const before = i > 0 ? s[i - 1] : '';
    const two = s.slice(i, i + 2);
    const three = s.slice(i, i + 3);
    const four = s.slice(i, i + 4);
    const five = s.slice(i, i + 5);
    const atEnd = i === s.length - 1;

    // Multi-letter suffixes / blends first.
    if (five === 'tious' || five === 'cious') { emit(parts, 'ʃəs', grp); i += 5; continue; }
    if (five === 'sious') { emit(parts, 'ʒəs', grp); i += 5; continue; }
    if (four === 'tion') { emit(parts, 'ʃən', grp); i += 4; continue; }
    if (four === 'sion') { emit(parts, ['s', 't'].includes(lastChar(parts.map((p) => p.ph).join(''))) ? 'ʃən' : 'ʒən', grp); i += 4; continue; }
    if (four === 'eigh') { emit(parts, 'eI', grp, true); i += 4; continue; }
    if (four === 'ough') {
      const ough = { through: 'u', though: 'O', thought: 'ɔ', bought: 'ɔ', brought: 'ɔ', tough: 'ʌ', rough: 'ʌ', enough: 'ʌ', cough: 'ɔf', dough: 'O' }[s];
      if (ough) { emit(parts, ough, grp, true); i += 4; continue; }
      emit(parts, 'ʌf', grp); i += 4; continue;
    }
    if (four === 'augh') { emit(parts, 'ɔ', grp, true); i += 4; continue; }

    if (three === 'tch') { emit(parts, 'ʧ', grp); i += 3; continue; }
    if (three === 'dge') { emit(parts, 'ʤ', grp); i += 3; continue; }
    if (three === 'sch') { emit(parts, 'sk', grp); i += 3; continue; }
    if (three === 'igh') { emit(parts, 'A', grp, true); i += 3; continue; }
    if (three === 'ear' && !/^[bcdfghjklmnpqrstvwxyz]+$/.test(rest)) {
      emit(parts, 'ɪɹ', grp, true); i += 3; continue;
    }
    if (three === 'air' || three === 'are') { emit(parts, 'ɛɹ', grp, true); i += 3; continue; }
    if (three === 'ire') { emit(parts, 'AIəɹ', grp, true); i += 3; continue; }
    if (three === 'ore') { emit(parts, 'ɔɹ', grp, true); i += 3; continue; }
    if (three === 'ure') { emit(parts, i === 0 ? 'jʊɹ' : 'əɹ', grp, true); i += 3; continue; }

    // Consonant digraphs.
    if (two === 'sh') { emit(parts, 'ʃ', grp); i += 2; continue; }
    if (two === 'ch') {
      emit(parts, /^(?:chr|chl|chm|chn|arch|tech|echo|chem|chir|chor)/.test(rest) || (i === 0 && /^ch[ry]/.test(rest)) ? 'k' : 'ʧ', grp);
      i += 2; continue;
    }
    if (two === 'th') {
      const voiced = TH_VOICED.test(s) || (i > 0 && i + 2 < s.length && 'aeiou'.includes(before) && 'aeiou'.includes(s[i + 2]) && !/^(?:math|eth|path|both|moth|cloth|tooth|teenth)/.test(s));
      emit(parts, voiced ? 'ð' : 'θ', grp); i += 2; continue;
    }
    if (two === 'ph') { emit(parts, 'f', grp); i += 2; continue; }
    if (two === 'wh') { emit(parts, /^who/.test(rest) ? 'h' : 'w', grp); i += 2; continue; }
    if (two === 'gh') { emit(parts, i === 0 ? 'ɡ' : '', grp); i += 2; continue; }
    if (two === 'ng') { emit(parts, 'ŋ', grp); i += 2; continue; }
    if (two === 'nk') { emit(parts, 'ŋk', grp); i += 2; continue; }
    if (two === 'qu') { emit(parts, 'kw', grp); i += 2; continue; }
    if (two === 'ck') { emit(parts, 'k', grp); i += 2; continue; }
    if (i === 0 && two === 'kn') { emit(parts, 'n', grp); i += 2; continue; }
    if (i === 0 && two === 'wr') { emit(parts, 'ɹ', grp); i += 2; continue; }
    if (i === 0 && two === 'gn') { emit(parts, 'n', grp); i += 2; continue; }
    if (i === 0 && two === 'ps') { emit(parts, 's', grp); i += 2; continue; }
    if (i === 0 && two === 'pt') { emit(parts, 't', grp); i += 2; continue; }
    if (i === 0 && two === 'rh') { emit(parts, 'ɹ', grp); i += 2; continue; }
    if (two === 'sc' && charIn('eiy', s[i + 2])) { emit(parts, 's', grp); i += 2; continue; }

    const c = s[i];
    // Vowel digraphs.
    if (two === 'ai' || two === 'ay') { emit(parts, 'eI', grp, true); i += 2; continue; }
    if (two === 'ee') { emit(parts, 'i', grp, true); i += 2; continue; }
    if (two === 'ea') {
      const short = /^(?:head|dead|bread|read|lead|meant|dealt|health|wealth|star|start|heart|earth|learn|early|bear|wear|pear)/.test(s);
      emit(parts, short ? 'ɛ' : 'i', grp, true); i += 2; continue;
    }
    if (two === 'ei' || two === 'ey') {
      emit(parts, /^(?:eight|neigh|weigh|grey|prey|they|survey)/.test(s) ? 'eI' : 'i', grp, true); i += 2; continue;
    }
    if (two === 'ie') {
      emit(parts, atEnd || /^(?:pie|tie|die|lie|cried|tried|fried|applied|supplied)/.test(s) ? 'AI' : 'i', grp, true); i += 2; continue;
    }
    if (two === 'oa' || two === 'oe') { emit(parts, 'O', grp, true); i += 2; continue; }
    if (two === 'oo') { emit(parts, charIn('kdt', s[i + 2]) || /^(?:good|wood|foot|book|look|took|hood|stood)/.test(s) ? 'ʊ' : 'u', grp, true); i += 2; continue; }
    if (two === 'oi' || two === 'oy') { emit(parts, 'Y', grp, true); i += 2; continue; }
    if (two === 'ou') {
      const p = /^(?:soup|group|route|through|you|bouquet)/.test(s) ? 'u'
        : /^(?:country|young|touch|rough|enough|double|trouble|cousin|southern|south|mouth|house|about|out|loud|cloud|proud|found|sound|ground|round|count|mount)/.test(s) ? 'W'
        : /^(?:could|would|should)/.test(s) ? 'ʊ' : 'ʌ';
      emit(parts, p, grp, true); i += 2; continue;
    }
    if (two === 'ow') {
      const p = atEnd || /^(?:know|show|grow|slow|low|blow|flow|bowl|own|down|town|brown|crown|how|now|cow|powder|flower|power|tower|shower|window|yellow|follow|shadow|narrow|borrow|sorrow|tomorrow)/.test(s)
        ? (/^(?:know|show|grow|slow|low|blow|flow|bowl|own|window|yellow|follow|shadow|narrow|borrow|sorrow|tomorrow)/.test(s) ? 'O' : 'W')
        : 'W';
      emit(parts, p, grp, true); i += 2; continue;
    }
    if (two === 'au' || two === 'aw') { emit(parts, 'ɔ', grp, true); i += 2; continue; }
    if (two === 'ar') { emit(parts, 'ɑɹ', grp, true); i += 2; continue; }
    if (two === 'er' || two === 'ir' || two === 'ur') {
      emit(parts, (two === 'er' && i + 2 === s.length) ? 'əɹ' : 'ɜɹ', grp, true); i += 2; continue;
    }
    if (two === 'or') { emit(parts, (i + 2 === s.length && charIn('w', before)) ? 'əɹ' : 'ɔɹ', grp, true); i += 2; continue; }

    // Single vowels.
    if ('aeiouy'.includes(c)) {
      if (c === 'e' && silentE && i === s.length - 1) { i++; continue; }
      // Open syllable => long; closed => short, unless silent-e makes it long.
      let long = nextIsOpen(s, i, silentE);
      let ph;
      if (c === 'y' && i === 0) { emit(parts, 'j', grp); i++; continue; }
      if (c === 'y' && i + 1 === s.length && G > 1) { ph = 'i'; }
      else if (c === 'a' && charIn('l', s[i + 1]) && (i + 2 === s.length || charIn('kdt', s[i + 2]))) ph = 'ɔ';
      else if (c === 'a' && before === 'w' && charIn('sht', s[i + 1])) ph = 'ɑ';
      else ph = long ? LONG_VOWEL[c] : SHORT_VOWEL[c];
      emit(parts, ph, grp, true);
      i++;
      continue;
    }

    // Single consonants.
    if (c === 'c') { emit(parts, charIn('eiy', s[i + 1]) ? 's' : 'k', grp); i++; continue; }
    if (c === 'g') {
      emit(parts, charIn('eiy', s[i + 1]) ? 'ʤ' : 'ɡ', grp);
      i++; continue;
    }
    if (c === 'x') { emit(parts, i === 0 ? 'z' : 'ks', grp); i++; continue; }
    if (c === 'q') { emit(parts, 'k', grp); i++; continue; }
    if (c === 's') {
      const next = s[i + 1] || '';
      const z = (!atEnd && i > 0 && 'aeiouy'.includes(before) && 'aeiouy'.includes(next))
        || (atEnd && prevPh(parts) && VOICED_END.has(lastChar(prevPh(parts))) && !SIBILANT.has(lastChar(prevPh(parts))));
      emit(parts, z ? 'z' : 's', grp); i++; continue;
    }
    if (CONS[c]) {
      // Skip doubled consonant second copy.
      if (s[i + 1] === c) { i++; continue; }
      emit(parts, CONS[c], grp); i++;
      continue;
    }
    i++;
  }

  // Stress placement.
  const effG = Math.max(1, G - (silentE ? 1 : 0));
  let primary = 0;
  if (effG === 1) primary = 0;
  else if (/(?:tion|sion|tious|cious|sious|ic|ical|ity|ity|ary|ory|ial|ian|ious|eous|ual|ize|ise|ify|ate)$/.test(s)) primary = Math.max(0, effG - 2);
  else if (/(?:ee|eer|ese|esque|ette|ain|aign|oon)$/.test(s)) primary = Math.max(0, effG - 1);
  else primary = effG >= 3 ? 1 : 0;
  const secondary = primary > 0 && effG >= 3 ? 0 : -1;

  const stressAtGroup = (target, mark) => {
    if (target < 0) return;
    // Prefer inserting before the first vowel phoneme of the target group.
    let idx = parts.findIndex((p) => p.g === target && p.vowel);
    if (idx < 0) idx = parts.findIndex((p) => p.g === target);
    if (idx < 0) return;
    parts[idx].ph = mark + parts[idx].ph;
  };
  stressAtGroup(secondary, SECONDARY);
  stressAtGroup(primary, PRIMARY);
  return parts.map((p) => p.ph).join('');
}

function nextIsOpen(s, i, silentE) {
  const c = s[i];
  const next = s[i + 1] || '';
  const after = s[i + 2] || '';
  if (!next) return false; // word-final vowel (silent e handled separately)
  // Consonant + silent e at end => long vowel.
  if (silentE && i + 3 === s.length && /[bcdfghjklmnpqrstvwxz]/.test(next) && s[i + 2] === 'e') return true;
  if ('aeiouy'.includes(next)) return true;
  if (next === 'r' || next === 'l') return false;
  // Single consonant followed by another vowel group or end of word => closed.
  return false;
}

function afterSibilantOrVoiced(stem) {
  const ch = lastChar(stem.toLowerCase());
  return SIBILANT.has(ch) || VOICED_END.has(ch);
}

// ---------------------------------------------------------------------------
// misaki.en.Lexicon port
// ---------------------------------------------------------------------------
function createEnG2P() {
  const rawGolds = lexiconData.golds;
  const rawSilvers = lexiconData.silvers;
  const locals = lexiconData.locals || {};
  const golds = growDictionary(rawGolds);
  const silvers = growDictionary(rawSilvers);
  const knownCache = Object.create(null);

  const get = (map, k) => (Object.prototype.hasOwnProperty.call(map, k) ? map[k] : undefined);
  const has = (map, k) => Object.prototype.hasOwnProperty.call(map, k);

  function isKnownDict(word) {
    // misaki.en.Lexicon.is_known (tag=None): lexicon membership + orthographic allowance
    if (has(golds, word) || has(SYMBOLS, word) || has(silvers, word)) return true;
    if (!isAlpha(word) || !hasLexiconOrds(word)) return false;
    if (word.length === 1) return true;
    if (word === word.toUpperCase() && has(golds, word.toLowerCase())) return true;
    return word.slice(1) === word.slice(1).toUpperCase();
  }

  // rojak_g2p.en_known: gold/silver membership + morphological candidates
  function known(w) {
    if (typeof w !== 'string' || !w) return false;
    if (w in knownCache) return knownCache[w];
    const hit = (x) => has(golds, x) || has(silvers, x);
    const cands = [w];
    const dbl = (x) => (x.length >= 3 && x[x.length - 1] === x[x.length - 2] ? [x.slice(0, -1)] : []);
    if (w.endsWith('s') && w.length > 3) {
      if (w.endsWith('es')) cands.push(w.slice(0, -2), w.slice(0, -1));
      else cands.push(w.slice(0, -1));
    }
    if (w.endsWith('ed') && w.length > 4) {
      const st = w.slice(0, -2);
      cands.push(st, st + 'e', ...dbl(st));
    }
    if (w.endsWith('ing') && w.length > 5) {
      const st = w.slice(0, -3);
      cands.push(st, st + 'e', ...dbl(st));
    }
    if (w.endsWith('ly') && w.length > 4) cands.push(w.slice(0, -2));
    if (w.endsWith('er') && w.length > 4) {
      const st = w.slice(0, -2);
      cands.push(st, st + 'e', ...dbl(st));
    }
    if (w.endsWith("'s") || w.endsWith('’s')) cands.push(w.slice(0, -2));
    const r = cands.some((x) => x && hit(x));
    knownCache[w] = r;
    return r;
  }

  function getNNP(word) {
    const ps = [];
    for (const c of word) {
      if (!isAlpha(c)) continue;
      const p = get(golds, c.toUpperCase());
      if (p == null) return [null, null];
      ps.push(typeof p === 'string' ? p : p.DEFAULT);
    }
    let joined = applyStress(ps.join(''), 0);
    const idx = joined.lastIndexOf(SECONDARY);
    if (idx >= 0) joined = joined.slice(0, idx) + PRIMARY + joined.slice(idx + 1);
    return [joined, 3];
  }

  function resolvePos(ps, tag, ctx) {
    let t = tag;
    if (ctx && ctx.futureVowel === undefined && has(ps, 'None')) t = 'None';
    else if (!has(ps, t)) t = parentTag(t);
    return has(ps, t) ? ps[t] : ps.DEFAULT;
  }

  function lookup(word, tag, stress, ctx) {
    let isNNP = false;
    if (word === word.toUpperCase() && !has(golds, word)) {
      word = word.toLowerCase();
      isNNP = tag === 'NNP';
    }
    let ps = get(golds, word);
    let rating = 4;
    if (ps === undefined && !isNNP) {
      ps = get(silvers, word);
      rating = 3;
    }
    if (ps && typeof ps === 'object') ps = resolvePos(ps, tag, ctx);
    if (ps == null || (isNNP && !ps.includes(PRIMARY))) {
      const [nnp, r] = getNNP(word);
      if (nnp != null) return [nnp, r];
    }
    if (ps == null) return [null, rating];
    return [applyStress(ps, stress), rating];
  }

  function getSpecialCase(word, tag, stress, ctx) {
    if (tag === 'ADD' && has(ADD_SYMBOLS, word)) return lookup(ADD_SYMBOLS[word], null, -0.5, ctx);
    if (has(SYMBOLS, word)) return lookup(SYMBOLS[word], null, null, ctx);
    if (word.includes('.') && isAlpha(word.replaceAll('.', '')) &&
        Math.max(...word.split('.').map((x) => x.length)) < 3) {
      return getNNP(word);
    }
    if (word === 'a' || word === 'A') return [tag === 'DT' ? 'ɐ' : 'ˈA', 4];
    if (word === 'am' || word === 'Am' || word === 'AM') {
      if (tag && tag.startsWith('NN')) return getNNP(word);
      const am = get(golds, 'am');
      const amPs = typeof am === 'object' ? am.DEFAULT : am;
      if (ctx.futureVowel === undefined || word !== 'am' || (stress && stress > 0)) return [amPs, 4];
      return ['ɐm', 4];
    }
    if (word === 'an' || word === 'An' || word === 'AN') {
      if (word === 'AN' && tag && tag.startsWith('NN')) return getNNP(word);
      return ['ɐn', 4];
    }
    if (word === 'I' && tag === 'PRP') return [SECONDARY + 'I', 4];
    if ((word === 'by' || word === 'By' || word === 'BY') && parentTag(tag) === 'ADV') return ['bˈI', 4];
    if (word === 'to' || word === 'To' || (word === 'TO' && (tag === 'TO' || tag === 'IN'))) {
      const to = get(golds, 'to');
      const toPs = typeof to === 'object' ? to.DEFAULT : to;
      return [ctx.futureVowel === undefined ? toPs : (ctx.futureVowel ? 'tʊ' : 'tə'), 4];
    }
    if (word === 'in' || word === 'In' || (word === 'IN' && tag !== 'NNP')) {
      return [(ctx.futureVowel === undefined || tag !== 'IN' ? PRIMARY : '') + 'ɪn', 4];
    }
    if (word === 'the' || word === 'The' || (word === 'THE' && tag === 'DT')) {
      return [ctx.futureVowel === true ? 'ði' : 'ðə', 4];
    }
    if (tag === 'IN' && /^vs\.?$/i.test(word)) return lookup('versus', null, null, ctx);
    if (word === 'used' || word === 'Used' || word === 'USED') {
      const u = get(golds, 'used');
      if ((tag === 'VBD' || tag === 'JJ') && ctx.futureTo && typeof u === 'object') return [u.VBD, 4];
      return [typeof u === 'object' ? u.DEFAULT : u, 4];
    }
    return [null, null];
  }

  const sSuffix = (stem) => {
    if (!stem) return null;
    const last = stem[stem.length - 1];
    if ('ptkfθ'.includes(last)) return stem + 's';
    if ('szʃʒʧʤ'.includes(last)) return stem + 'ᵻz';
    return stem + 'z';
  };
  const edSuffix = (stem) => {
    if (!stem) return null;
    const last = stem[stem.length - 1];
    if ('pkfθʃsʧ'.includes(last)) return stem + 't';
    if (last === 'd') return stem + 'ᵻd';
    if (last !== 't') return stem + 'd';
    if (stem.length < 2) return stem + 'ɪd';
    if (US_TAUS.has(stem[stem.length - 2])) return stem.slice(0, -1) + 'ɾᵻd';
    return stem + 'ᵻd';
  };
  const ingSuffix = (stem) => {
    if (!stem) return null;
    if (stem.length > 1 && stem[stem.length - 1] === 't' && US_TAUS.has(stem[stem.length - 2])) {
      return stem.slice(0, -1) + 'ɾɪŋ';
    }
    return stem + 'ɪŋ';
  };

  function stemS(word, tag, stress, ctx) {
    if (word.length < 3 || !word.endsWith('s')) return [null, null];
    let stem;
    if (!word.endsWith('ss') && isKnownDict(word.slice(0, -1))) stem = word.slice(0, -1);
    else if ((word.endsWith("'s") || (word.length > 4 && word.endsWith('es') && !word.endsWith('ies'))) &&
             isKnownDict(word.slice(0, -2))) stem = word.slice(0, -2);
    else if (word.length > 4 && word.endsWith('ies') && isKnownDict(word.slice(0, -3) + 'y')) stem = word.slice(0, -3) + 'y';
    else return [null, null];
    const [ps, rating] = lookup(stem, tag, stress, ctx);
    return [sSuffix(ps), rating];
  }
  function stemEd(word, tag, stress, ctx) {
    if (word.length < 4 || !word.endsWith('d')) return [null, null];
    let stem;
    if (!word.endsWith('dd') && isKnownDict(word.slice(0, -1))) stem = word.slice(0, -1);
    else if (word.length > 4 && word.endsWith('ed') && !word.endsWith('eed') && isKnownDict(word.slice(0, -2))) stem = word.slice(0, -2);
    else return [null, null];
    const [ps, rating] = lookup(stem, tag, stress, ctx);
    return [edSuffix(ps), rating];
  }
  function stemIng(word, tag, stress, ctx) {
    if (word.length < 5 || !word.endsWith('ing')) return [null, null];
    let stem;
    if (word.length > 5 && isKnownDict(word.slice(0, -3))) stem = word.slice(0, -3);
    else if (isKnownDict(word.slice(0, -3) + 'e')) stem = word.slice(0, -3) + 'e';
    else if (word.length > 5 && /([bcdgklmnprstvxz])\1ing$|cking$/.test(word) && isKnownDict(word.slice(0, -4))) stem = word.slice(0, -4);
    else return [null, null];
    const [ps, rating] = lookup(stem, tag, stress, ctx);
    return [ingSuffix(ps), rating];
  }

  function getWord(word, tag, stress, ctx) {
    let [ps, rating] = getSpecialCase(word, tag, stress, ctx);
    if (ps != null) return [ps, rating];
    const wl = word.toLowerCase();
    if (word.length > 1 && word.replaceAll("'", '') && isAlpha(word.replaceAll("'", '')) &&
        word !== wl && (tag !== 'NNP' || word.length > 7) &&
        !has(golds, word) && !has(silvers, word) &&
        (word === word.toUpperCase() || word.slice(1) === word.slice(1).toLowerCase()) &&
        (has(golds, wl) || has(silvers, wl) ||
          [stemS, stemEd, stemIng].some((fn) => fn(wl, tag, stress, ctx)[0] != null))) {
      word = wl;
    }
    if (isKnownDict(word)) return lookup(word, tag, stress, ctx);
    if (word.endsWith("s'") && isKnownDict(word.slice(0, -2) + "'s")) return lookup(word.slice(0, -2) + "'s", tag, stress, ctx);
    if (word.endsWith("'") && isKnownDict(word.slice(0, -1))) return lookup(word.slice(0, -1), tag, stress, ctx);
    let out = stemS(word, tag, stress, ctx);
    if (out[0] != null) return out;
    out = stemEd(word, tag, stress, ctx);
    if (out[0] != null) return out;
    out = stemIng(word, tag, stress, stress == null ? 0.5 : stress, ctx);
    if (out[0] != null) return out;
    return [null, null];
  }

  // Light stand-in for spaCy's POS tag on isolated words.
  function guessTag(word) {
    if (word === 'a' || word === 'A' || word === 'an' || word === 'An' || word === 'the' || word === 'The') return 'DT';
    if (word === 'I') return 'PRP';
    if (word === 'to' || word === 'To') return 'TO';
    if (word === 'in' || word === 'In') return 'IN';
    if (word === 'am' || word === 'Am' || word === 'AM') return 'VBP';
    if (word === 'by' || word === 'By' || word === 'BY') return 'IN';
    return null;
  }

  function convertPs(ps) {
    // misaki.en.G2P.__call__ for version != '2.0' (Kuih uses default version=None)
    return ps ? ps.replaceAll('ɾ', 'T').replaceAll('ʔ', 't') : ps;
  }

  function phonemizeOne(text, ctx) {
    if (has(locals, text.toLowerCase())) return get(locals, text.toLowerCase());
    const stress = text === text.toLowerCase() ? null : (text === text.toUpperCase() ? 2 : 0.5);
    const tag = guessTag(text);
    const [ps] = getWord(text, tag, stress, ctx);
    return ps == null ? ltsFallback(text) : ps; // OOV fallback: never ❓
  }

  function phonemizeWord(word, ctx) {
    const text = word.replace(/[‘’]/g, "'").normalize('NFKC');
    // misaki's subtokenize splits lower->upper camelCase boundaries (iPhone -> i + Phone)
    if (/[a-z][A-Z]/.test(text)) {
      const parts = text.split(/(?<=[a-z])(?=[A-Z])/);
      const pss = parts.map((p) => phonemizeOne(p, ctx));
      if (parts.length === 2 && parts[0].length === 1) pss[1] = applyStress(pss[1], -0.5);
      return convertPs(pss.join(''));
    }
    return convertPs(phonemizeOne(text, ctx));
  }

  // Parse LINK_REGEX features the same way as misaki.en.G2P.preprocess.
  function parseLinks(src) {
    const re = new RegExp(LINK_REGEX.source, 'g');
    const plain = [];
    const overrides = new Map(); // token index -> { ph?, stress?, flags? }
    let text = src.trimStart();
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      const before = text.slice(last, m.index);
      for (const t of before.split(/\s+/)) if (t) plain.push({ text: t });
      const feat = m[2];
      let f = null;
      if (/^-?\d+$/.test(feat) || feat === '0.5' || feat === '+0.5' || feat === '-0.5') f = feat;
      else if (feat.length > 1 && feat[0] === '/' && feat.endsWith('/')) f = '/' + feat.slice(1).replace(/\/+$/, '');
      else if (feat.length > 1 && feat[0] === '#' && feat.endsWith('#')) f = '#' + feat.slice(1).replace(/#+$/, '');
      if (f !== null) {
        const idx = plain.length;
        if (f.startsWith('/')) overrides.set(idx, { ph: f.slice(1) });
        else if (f.startsWith('#')) overrides.set(idx, { flags: f.slice(1) });
        else overrides.set(idx, { stress: f });
      }
      plain.push({ text: m[1] });
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      for (const t of text.slice(last).split(/\s+/)) if (t) plain.push({ text: t });
    }
    return { plain, overrides };
  }

  const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  function numberToPhonemes(digits) {
    const n = Number(digits);
    if (!Number.isFinite(n) || n > 999999) return null;
    const words = [];
    if (n < 20) words.push(NUMBER_WORDS[n]);
    else if (n < 100) { words.push(['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'][Math.floor(n / 10)]); if (n % 10) words.push(NUMBER_WORDS[n % 10]); }
    else {
      words.push(NUMBER_WORDS[Math.floor(n / 100)], 'hundred');
      if (n % 100) words.push(...numberToPhonemes(String(n % 100)));
    }
    return words.map((w) => phonemizeWord(w, { futureVowel: undefined, futureTo: false })).join(' ');
  }

  function phonemize(src) {
    const { plain, overrides } = parseLinks(String(src || ''));
    const tokens = [];
    const ctx = { futureVowel: undefined, futureTo: false };
    for (let i = 0; i < plain.length; i++) {
      const raw = plain[i].text;
      const ov = overrides.get(i);
      let ph;
      if (ov && ov.ph != null) {
        ph = convertPs(ov.ph);
      } else if (/^[0-9]+$/.test(raw)) {
        ph = numberToPhonemes(raw) || ltsFallback(raw);
      } else if (isAlpha(raw) || /^[A-Za-z'’]+$/.test(raw)) {
        ph = phonemizeWord(raw, ctx);
      } else {
        // Punctuation / junk tokens: pass through punctuation like misaki does.
        ph = [...raw].filter((c) => PUNCTS.has(c) || c === '(' || c === ')' || c === '-' || c === '—').join('');
      }
      if (ov && ov.stress != null) ph = applyStress(ph, Number(ov.stress));
      tokens.push({ text: raw, phonemes: ph });
    }
    // Join preserving whitespace roughly as misaki (space between distinct words).
    const phonemes = tokens.map((t) => t.phonemes).filter((p) => p !== '').join(' ');
    return { phonemes, tokens };
  }

  return {
    known,
    phonemize,
    lexicon: { golds, silvers, locals },
    // Lower-level helpers for frontends that need misaki's is_known / lookup.
    isKnown: isKnownDict,
    applyStress,
  };
}
return {LINK_REGEX, US_VOCAB, applyStress, createEnG2P};
});
__def('mod_zh',function(){
// Mandarin (Chinese) G2P port of misaki.zh.ZHFrontend (version 1.1),
// adapted from PaddleSpeech's zh_frontend.py / tone_sandhi.py (Apache-2.0).
// Data in ../frontend-data/zh.json is built by scripts/build-zh-data.py from
// pypinyin (small phrase dict + char dict, no large_pinyin) and jieba dict.txt.
// No npm dependencies, Node 20+ / modern browsers (JSON import attributes).
//
// Simplifications vs Python misaki/jieba:
//  - jieba's HMM segmentation/tagging is not ported. Segmentation uses jieba's
//    maximum-probability DAG over all single-char entries, the top 55,000
//    multi-char entries of dict.txt, and polyphonic pypinyin phrases; POS tags
//    come from dict.txt (with a compact char->POS fallback from HMM emissions).
//    Words produced only by jieba's HMM (e.g. 好不好, 听不懂) can differ.
//  - ToneSandhi._split_word (jieba.cut_for_search) is approximated by searching
//    dict substrings and picking the shortest one, as in the original.
//  - Tone sandhi, erhua, pypinyin FMM and ZH_MAP conversion are otherwise
//    ported directly from the Python source.
const zhData=__K.data.zhData;

const ZH_MAP = {
  b: 'ㄅ', p: 'ㄆ', m: 'ㄇ', f: 'ㄈ', d: 'ㄉ', t: 'ㄊ', n: 'ㄋ', l: 'ㄌ',
  g: 'ㄍ', k: 'ㄎ', h: 'ㄏ', j: 'ㄐ', q: 'ㄑ', x: 'ㄒ', zh: 'ㄓ', ch: 'ㄔ',
  sh: 'ㄕ', r: 'ㄖ', z: 'ㄗ', c: 'ㄘ', s: 'ㄙ', a: 'ㄚ', o: 'ㄛ', e: 'ㄜ',
  ie: 'ㄝ', ai: 'ㄞ', ei: 'ㄟ', ao: 'ㄠ', ou: 'ㄡ', an: 'ㄢ', en: 'ㄣ',
  ang: 'ㄤ', eng: 'ㄥ', er: 'ㄦ', i: 'ㄧ', u: 'ㄨ', v: 'ㄩ', ii: 'ㄭ',
  iii: '十', ve: '月', ia: '压', ian: '言', iang: '阳', iao: '要', in: '阴',
  ing: '应', iong: '用', iou: '又', ong: '中', ua: '穵', uai: '外', uan: '万',
  uang: '王', uei: '为', uen: '文', ueng: '瓮', uo: '我', van: '元', vn: '云',
};
for (const p of ';:,.!?/—…"()“” 12345R') ZH_MAP[p] = p;

const UNK = '❓';
const FRONTEND_PUNC = new Set(';:,.!?—…"()“”');
const SANDHI_PUNC = new Set("、：，；。？！“”‘’':,;.?!");
const X_ENG = new Set(['x', 'eng']);
const LOGTOTAL = Math.log(60101967); // jieba.dt.total (full dict.txt)

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-';
const SYLLS = zhData.s; // [[initial, finalTone3], ...]
const CHARS = zhData.c; // char -> 2-char syllable code
const PHRASES = zhData.p; // phrase -> concatenated 2-char syllable codes
const TAGS = zhData.k;
const CPOS = zhData.cpos;

const FREQ = new Map();
const POS = new Map();
for (const [word, freq, pi] of zhData.d) {
  FREQ.set(word, freq);
  POS.set(word, TAGS[pi]);
}
function fallbackPos(word) {
  const p = POS.get(word);
  if (p) return p;
  if (word.length === 1 && CPOS[word] !== undefined) return TAGS[CPOS[word]];
  return 'x';
}

// Prefix set for pypinyin's forward maximum matching (no_non_phrases=True).
const PREFIX = new Set();
for (const phrase of Object.keys(PHRASES)) {
  for (let i = 1; i <= phrase.length; i++) PREFIX.add(phrase.slice(0, i));
}

const decodedSylls = new Map();
function decode(code) {
  let out = decodedSylls.get(code);
  if (out) return out;
  out = [];
  for (let i = 0; i < code.length; i += 2) {
    const idx = ALPHA.indexOf(code[i]) * 64 + ALPHA.indexOf(code[i + 1]);
    out.push(SYLLS[idx]);
  }
  decodedSylls.set(code, out);
  return out;
}

// --- jieba-like maximum probability segmentation -------------------------

const HAN_BLOCK = /[\u4e00-\u9fd5A-Za-z0-9+#&\._]+/g;
const RE_NUM = /^[\.0-9]+$/;
const RE_ENG = /^[a-zA-Z0-9]+$/;

function dagFor(text) {
  const dag = [];
  const n = text.length;
  for (let k = 0; k < n; k++) {
    const hits = [];
    let i = k;
    let frag = text[k];
    while (i < n && FREQ.has(frag)) {
      if (FREQ.get(frag)) hits.push(i);
      i++;
      frag = text.slice(k, i + 1);
    }
    if (!hits.length) hits.push(k);
    dag.push(hits);
  }
  return dag;
}

function cutBlock(block) {
  const dag = dagFor(block);
  const n = block.length;
  const routeScore = new Float64Array(n + 1);
  const routeEnd = new Int32Array(n + 1);
  for (let idx = n - 1; idx >= 0; idx--) {
    let best = -Infinity;
    let bestEnd = idx;
    for (const end of dag[idx]) {
      const s = Math.log(FREQ.get(block.slice(idx, end + 1)) || 1) - LOGTOTAL + routeScore[end + 1];
      if (s > best) { best = s; bestEnd = end; }
    }
    routeScore[idx] = best;
    routeEnd[idx] = bestEnd;
  }
  const out = [];
  let buf = '';
  const flushBuf = () => {
    if (!buf) return;
    if (buf.length === 1) {
      out.push([buf, fallbackPos(buf)]);
    } else if (!FREQ.get(buf)) {
      // HMM __cut_detail fallback: English -> eng, digits -> m, other -> x.
      for (const m of buf.match(/[a-zA-Z0-9]+|[\u4e00-\u9fd5]|[^\u4e00-\u9fd5a-zA-Z0-9]/g) || []) {
        if (RE_ENG.test(m)) out.push([m, RE_NUM.test(m) ? 'm' : 'eng']);
        else if (/[\u4e00-\u9fd5]/.test(m)) out.push([m, fallbackPos(m)]);
        else out.push([m, 'x']);
      }
    } else {
      for (const ch of buf) out.push([ch, fallbackPos(ch)]);
    }
    buf = '';
  };
  let x = 0;
  while (x < n) {
    const y = routeEnd[x];
    const word = block.slice(x, y + 1);
    if (y === x) {
      buf += word;
    } else {
      flushBuf();
      out.push([word, fallbackPos(word)]);
    }
    x = y + 1;
  }
  flushBuf();
  return out;
}

function segment(text) {
  const out = [];
  let last = 0;
  HAN_BLOCK.lastIndex = 0;
  let m;
  while ((m = HAN_BLOCK.exec(text)) !== null) {
    for (const ch of text.slice(last, m.index)) out.push([ch, 'x']);
    out.push(...cutBlock(m[0]));
    last = m.index + m[0].length;
  }
  for (const ch of text.slice(last)) out.push([ch, 'x']);
  return out;
}

// Emulation of jieba.cut_for_search used by ToneSandhi._split_word.
function subwordsOf(word) {
  const found = [];
  for (let len = 2; len <= word.length; len++) {
    for (let start = 0; start + len <= word.length; start++) {
      const sub = word.slice(start, start + len);
      if (FREQ.has(sub)) found.push(sub);
    }
  }
  found.sort((a, b) => a.length - b.length);
  return found;
}

// --- pypinyin INITIALS / FINALS_TONE3 emulation ---------------------------

function isHan(ch) {
  const cp = ch.codePointAt(0);
  return (cp === 0x3007 || (cp >= 0x3400 && cp <= 0x4dbf) ||
    (cp >= 0x4e00 && cp <= 0x9fff) || (cp >= 0xf900 && cp <= 0xfaff));
}

// Port of pypinyin.contrib.mmseg.Seg.cut (no_non_phrases=True).
function fmmCut(text) {
  const out = [];
  let remain = text;
  while (remain) {
    let matched = '';
    let lastValid = '';
    let lastIdx = 0;
    let broken = false;
    for (let i = 0; i < remain.length; i++) {
      const w = remain.slice(0, i + 1);
      if (PREFIX.has(w)) {
        matched = w;
        if (Object.prototype.hasOwnProperty.call(PHRASES, w)) {
          lastValid = w;
          lastIdx = i + 1;
        }
      } else {
        broken = true;
        if (lastValid) { out.push(lastValid); remain = remain.slice(lastIdx); }
        else if (matched) { out.push(matched); remain = remain.slice(matched.length); }
        else { out.push(remain[0]); remain = remain.slice(1); }
        break;
      }
    }
    if (!broken) {
      if (lastValid) { out.push(lastValid); remain = remain.slice(lastIdx); }
      else { out.push(remain); break; }
    }
  }
  return out;
}

function splitHanRuns(word) {
  const out = [];
  let cur = '';
  let curHan = null;
  for (const ch of word) {
    const han = isHan(ch);
    if (curHan !== null && han !== curHan) { out.push([cur, curHan]); cur = ''; }
    curHan = han;
    cur += ch;
  }
  if (cur) out.push([cur, curHan]);
  return out;
}

// Returns [orig_initials, orig_finals] exactly as pypinyin lazy_pinyin with
// Style.INITIALS / Style.FINALS_TONE3 and neutral_tone_with_five=True.
function getInitialsFinalsRaw(word) {
  const initials = [];
  const finals = [];
  for (const [run, han] of splitHanRuns(word)) {
    if (!han) {
      // pypinyin handle_nopinyin(errors='default') returns the non-Han run as-is.
      initials.push(run);
      finals.push(run);
      continue;
    }
    for (const seg of fmmCut(run)) {
      if (Object.prototype.hasOwnProperty.call(PHRASES, seg)) {
        for (const [ini, fin] of decode(PHRASES[seg])) { initials.push(ini); finals.push(fin); }
      } else {
        // pypinyin _phrase_pinyin(): non-phrase segments fall back per char.
        for (const ch of seg) {
          const code = CHARS[ch];
          if (code) {
            for (const [ini, fin] of decode(code)) { initials.push(ini); finals.push(fin); }
          } else { initials.push(''); finals.push('5'); }
        }
      }
    }
  }
  // pypinyin >= 0.44.0: '嗯' needs a non-empty final.
  for (let i = 0; i < word.length; i++) {
    if (word[i] === '嗯') finals[i] = 'n2';
  }
  return [initials, finals];
}

function getFinalsTone3(word) {
  return getInitialsFinalsRaw(word)[1];
}

function applyIFix(initials, finals) {
  for (let i = 0; i < finals.length; i++) {
    const v = finals[i];
    const c = initials[i];
    if (/^i\d/.test(v)) {
      if (c === 'z' || c === 'c' || c === 's') finals[i] = v.replace(/i/g, 'ii');
      else if (c === 'zh' || c === 'ch' || c === 'sh' || c === 'r') finals[i] = v.replace(/i/g, 'iii');
    }
  }
  return [initials, finals];
}

// --- ToneSandhi (port of misaki/tone_sandhi.py) ---------------------------

const MUST_NEUTRAL = new Set(`麻烦 麻利 鸳鸯 高粱 骨头 骆驼 马虎 首饰 馒头 馄饨 风筝 难为 队伍 阔气 闺女 门道 锄头 铺盖 铃铛 铁匠 钥匙 里脊 里头 部分 那么 道士 造化 迷糊 连累 这么 这个 运气 过去 软和 转悠 踏实 跳蚤 跟头 趔趄 财主 豆腐 讲究 记性 记号 认识 规矩 见识 裁缝 补丁 衣裳 衣服 衙门 街坊 行李 行当 蛤蟆 蘑菇 薄荷 葫芦 葡萄 萝卜 荸荠 苗条 苗头 苍蝇 芝麻 舒服 舒坦 舌头 自在 膏药 脾气 脑袋 脊梁 能耐 胳膊 胭脂 胡萝 胡琴 胡同 聪明 耽误 耽搁 耷拉 耳朵 老爷 老实 老婆 戏弄 将军 翻腾 罗嗦 罐头 编辑 结实 红火 累赘 糨糊 糊涂 精神 粮食 簸箕 篱笆 算计 算盘 答应 笤帚 笑语 笑话 窟窿 窝囊 窗户 稳当 稀罕 称呼 秧歌 秀气 秀才 福气 祖宗 砚台 码头 石榴 石头 石匠 知识 眼睛 眯缝 眨巴 眉毛 相声 盘算 白净 痢疾 痛快 疟疾 疙瘩 疏忽 畜生 生意 甘蔗 琵琶 琢磨 琉璃 玻璃 玫瑰 玄乎 狐狸 状元 特务 牲口 牙碜 牌楼 爽快 爱人 热闹 烧饼 烟筒 烂糊 点心 炊帚 灯笼 火候 漂亮 滑溜 溜达 温和 清楚 消息 浪头 活泼 比方 正经 欺负 模糊 槟榔 棺材 棒槌 棉花 核桃 栅栏 柴火 架势 枕头 枇杷 机灵 本事 木头 木匠 朋友 月饼 月亮 暖和 明白 时候 新鲜 故事 收拾 收成 提防 挖苦 挑剔 指甲 指头 拾掇 拳头 拨弄 招牌 招呼 抬举 护士 折腾 扫帚 打量 打算 打扮 打听 打发 扎实 扁担 戒指 懒得 意识 意思 悟性 怪物 思量 怎么 念头 念叨 别人 快活 忙活 志气 心思 得罪 张罗 弟兄 开通 应酬 庄稼 干事 帮手 帐篷 希罕 师父 师傅 巴结 巴掌 差事 工夫 岁数 屁股 尾巴 少爷 小气 小伙 将就 对头 对付 寡妇 家伙 客气 实在 官司 学问 字号 嫁妆 媳妇 媒人 婆家 娘家 委屈 姑娘 姐夫 妯娌 妥当 妖精 奴才 女婿 头发 太阳 大爷 大方 大意 大夫 多少 多么 外甥 壮实 地道 地方 在乎 困难 嘴巴 嘱咐 嘟囔 嘀咕 喜欢 喇嘛 喇叭 商量 唾沫 哑巴 哈欠 哆嗦 咳嗽 和尚 告诉 告示 含糊 吓唬 后头 名字 名堂 合同 吆喝 叫唤 口袋 厚道 厉害 千斤 包袱 包涵 匀称 勤快 动静 动弹 功夫 力气 前头 刺猬 刺激 别扭 利落 利索 利害 分析 出息 凑合 凉快 冷战 冤枉 冒失 养活 关系 先生 兄弟 便宜 使唤 佩服 作坊 体面 位置 似的 伙计 休息 什么 人家 亲戚 亲家 交情 云彩 事情 买卖 主意 丫头 丧气 两口 东西 东家 世故 不由 下水 下巴 上头 上司 丈夫 丈人 一辈 那个 菩萨 父亲 母亲 咕噜 邋遢 费用 冤家 甜头 介绍 荒唐 大人 泥鳅 幸福 熟悉 计划 扑腾 蜡烛 姥爷 照顾 喉咙 吉他 弄堂 蚂蚱 凤凰 拖沓 寒碜 糟蹋 倒腾 报复 逻辑 盘缠 喽啰 牢骚 咖喱 扫把 惦记`.split(' '));
const MUST_NOT_NEUTRAL = new Set(`男子 女子 分子 原子 量子 莲子 石子 瓜子 电子 人人 虎虎 幺幺 干嘛 学子 哈哈 数数 袅袅 局地 以下 娃哈哈 花花草草 留得 耕地 想想 熙熙 攘攘 卵子 死死 冉冉 恳恳 佼佼 吵吵 打打 考考 整整 莘莘 落地 算子 家家户户 青青`.split(' '));
const BU = '不';
const YI = '一';
const setTone = (final, tone) => final.slice(0, -1) + tone;
const lastTone = (final) => final[final.length - 1];
// Python str.isnumeric() includes Chinese numerals (一二三...), unlike JS \p{N}.
const isNumeric = (ch) => /[\d一二三四五六七八九十百千万亿〇零壹贰叁肆伍陆柒捌玖拾佰仟]/u.test(ch);

class ToneSandhi {
  _splitWord(word) {
    const subs = subwordsOf(word);
    // sorted by length ascending (stable), first subword
    const first = subs.length ? subs[0] : word[0];
    const idx = word.indexOf(first);
    return idx === 0
      ? [first, word.slice(first.length)]
      : [word.slice(0, word.length - first.length), first];
  }

  _neuralSandhi(word, pos, finals) {
    if (MUST_NOT_NEUTRAL.has(word)) return finals;
    for (let j = 0; j < word.length; j++) {
      if (j - 1 >= 0 && word[j] === word[j - 1] && pos[0] && 'nva'.includes(pos[0])) {
        finals[j] = setTone(finals[j], '5');
      }
    }
    const geIdx = word.indexOf('个');
    if (word.length >= 1 && '吧呢啊呐噻嘛吖嗨呐哦哒滴哩哟喽啰耶喔诶'.includes(word[word.length - 1])) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if (word.length >= 1 && '的地得'.includes(word[word.length - 1])) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if (word.length === 1 && '了着过'.includes(word) && ['ul', 'uz', 'ug'].includes(pos)) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if (word.length > 1 && '们子'.includes(word[word.length - 1]) && ['r', 'n'].includes(pos)) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if (word.length > 1 && '上下'.includes(word[word.length - 1]) && ['s', 'l', 'f'].includes(pos)) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if (word.length > 1 && '来去'.includes(word[word.length - 1]) &&
               '上下进出回过起开'.includes(word[word.length - 2])) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    } else if ((geIdx >= 1 &&
               (isNumeric(word[geIdx - 1]) || '几有两半多各整每做是'.includes(word[geIdx - 1]))) ||
               word === '个') {
      finals[geIdx] = setTone(finals[geIdx], '5');
    } else if (MUST_NEUTRAL.has(word) || MUST_NEUTRAL.has(word.slice(-2))) {
      finals[finals.length - 1] = setTone(finals[finals.length - 1], '5');
    }

    const wordList = this._splitWord(word);
    const finalsList = [finals.slice(0, wordList[0].length), finals.slice(wordList[0].length)];
    for (let i = 0; i < wordList.length; i++) {
      const w = wordList[i];
      if (MUST_NEUTRAL.has(w) || MUST_NEUTRAL.has(w.slice(-2))) {
        finalsList[i][finalsList[i].length - 1] = setTone(finalsList[i][finalsList[i].length - 1], '5');
      }
    }
    return finalsList[0].concat(finalsList[1]);
  }

  _buSandhi(word, finals) {
    if (word.length === 3 && word[1] === BU) {
      finals[1] = setTone(finals[1], '5');
    } else {
      for (let i = 0; i < word.length; i++) {
        if (word[i] === BU && i + 1 < word.length && lastTone(finals[i + 1]) === '4') {
          finals[i] = setTone(finals[i], '2');
        }
      }
    }
    return finals;
  }

  _yiSandhi(word, finals) {
    if (word.includes(YI) && [...word].every(c => c === YI || isNumeric(c))) return finals;
    if (word.length === 3 && word[1] === YI && word[0] === word[2]) {
      finals[1] = setTone(finals[1], '5');
    } else if (word.startsWith('第一')) {
      finals[1] = setTone(finals[1], '1');
    } else {
      for (let i = 0; i < word.length; i++) {
        if (word[i] === YI && i + 1 < word.length) {
          if (lastTone(finals[i + 1]) === '4' || lastTone(finals[i + 1]) === '5') {
            finals[i] = setTone(finals[i], '2');
          } else if (!SANDHI_PUNC.has(word[i + 1])) {
            finals[i] = setTone(finals[i], '4');
          }
        }
      }
    }
    return finals;
  }

  _allToneThree(finals) {
    return finals.every(f => lastTone(f) === '3');
  }

  _threeSandhi(word, finals) {
    if (word.length === 2 && this._allToneThree(finals)) {
      finals[0] = setTone(finals[0], '2');
    } else if (word.length === 3) {
      const wordList = this._splitWord(word);
      if (this._allToneThree(finals)) {
        if (wordList[0].length === 2) {
          finals[0] = setTone(finals[0], '2');
          finals[1] = setTone(finals[1], '2');
        } else if (wordList[0].length === 1) {
          finals[1] = setTone(finals[1], '2');
        }
      } else {
        const finalsList = [finals.slice(0, wordList[0].length), finals.slice(wordList[0].length)];
        for (let i = 0; i < 2; i++) {
          const sub = finalsList[i];
          if (this._allToneThree(sub) && sub.length === 2) {
            sub[0] = setTone(sub[0], '2');
          } else if (i === 1 && !this._allToneThree(sub) &&
                     lastTone(sub[0]) === '3' && lastTone(finalsList[0][finalsList[0].length - 1]) === '3') {
            finalsList[0][finalsList[0].length - 1] = setTone(finalsList[0][finalsList[0].length - 1], '2');
          }
        }
        finals = finalsList[0].concat(finalsList[1]);
      }
    } else if (word.length === 4) {
      const finalsList = [finals.slice(0, 2), finals.slice(2)];
      finals = [];
      for (const sub of finalsList) {
        if (this._allToneThree(sub)) sub[0] = setTone(sub[0], '2');
        finals.push(...sub);
      }
    }
    return finals;
  }

  _mergeBu(seg) {
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      let [word, pos] = seg[i];
      const lastWord = i > 0 ? seg[i - 1][0] : null;
      if (pos !== 'x' && pos !== 'eng' && lastWord === BU) word = lastWord + word;
      const nextPos = i + 1 < seg.length ? seg[i + 1][1] : null;
      if (word !== BU || nextPos === null || X_ENG.has(nextPos)) out.push([word, pos]);
    }
    return out;
  }

  _mergeYi(seg) {
    let out = [];
    let skipNext = false;
    for (let i = 0; i < seg.length; i++) {
      if (skipNext) { skipNext = false; continue; }
      const [word, pos] = seg[i];
      if (i - 1 >= 0 && word === YI && i + 1 < seg.length &&
          seg[i - 1][0] === seg[i + 1][0] && seg[i - 1][1] === 'v' &&
          !X_ENG.has(seg[i + 1][1])) {
        out[out.length - 1] = [out[out.length - 1][0] + YI + seg[i + 1][0], out[out.length - 1][1]];
        skipNext = true;
      } else out.push([word, pos]);
    }
    const out2 = [];
    for (const [word, pos] of out) {
      if (out2.length && out2[out2.length - 1][0] === YI && !X_ENG.has(pos)) {
        out2[out2.length - 1] = [out2[out2.length - 1][0] + word, out2[out2.length - 1][1]];
      } else out2.push([word, pos]);
    }
    return out2;
  }

  _isReduplication(word) {
    return word.length === 2 && word[0] === word[1];
  }

  _mergeContinuousThreeTones(seg) {
    const finalsList = seg.map(([word, pos]) => X_ENG.has(pos) ? ['0'] : getFinalsTone3(word));
    const mergeLast = new Array(seg.length).fill(false);
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      const [word, pos] = seg[i];
      if (!X_ENG.has(pos) && i - 1 >= 0 &&
          this._allToneThree(finalsList[i - 1]) && this._allToneThree(finalsList[i]) &&
          !mergeLast[i - 1]) {
        if (!this._isReduplication(seg[i - 1][0]) &&
            seg[i - 1][0].length + word.length <= 3) {
          out[out.length - 1][0] += word;
          mergeLast[i] = true;
        } else out.push([word, pos]);
      } else out.push([word, pos]);
    }
    return out;
  }

  _mergeContinuousThreeTones2(seg) {
    const finalsList = seg.map(([word, pos]) => X_ENG.has(pos) ? ['0'] : getFinalsTone3(word));
    const mergeLast = new Array(seg.length).fill(false);
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      const [word, pos] = seg[i];
      if (!X_ENG.has(pos) && i - 1 >= 0 &&
          lastTone(finalsList[i - 1][finalsList[i - 1].length - 1]) === '3' &&
          lastTone(finalsList[i][0]) === '3' && !mergeLast[i - 1]) {
        if (!this._isReduplication(seg[i - 1][0]) &&
            seg[i - 1][0].length + word.length <= 3) {
          out[out.length - 1][0] += word;
          mergeLast[i] = true;
        } else out.push([word, pos]);
      } else out.push([word, pos]);
    }
    return out;
  }

  _mergeEr(seg) {
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      const [word, pos] = seg[i];
      if (i - 1 >= 0 && word === '儿' && !X_ENG.has(out[out.length - 1][1])) {
        out[out.length - 1][0] += word;
      } else out.push([word, pos]);
    }
    return out;
  }

  _mergeReduplication(seg) {
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      const [word, pos] = seg[i];
      if (out.length && word === out[out.length - 1][0] && !X_ENG.has(pos)) {
        out[out.length - 1][0] += word;
      } else out.push([word, pos]);
    }
    return out;
  }

  preMergeForModify(seg) {
    seg = this._mergeBu(seg);
    seg = this._mergeYi(seg);
    seg = this._mergeReduplication(seg);
    seg = this._mergeContinuousThreeTones(seg);
    seg = this._mergeContinuousThreeTones2(seg);
    seg = this._mergeEr(seg);
    return seg;
  }

  modifiedTone(word, pos, finals) {
    finals = this._buSandhi(word, finals);
    finals = this._yiSandhi(word, finals);
    finals = this._neuralSandhi(word, pos, finals);
    finals = this._threeSandhi(word, finals);
    return finals;
  }
}

// --- ZHFrontend ----------------------------------------------------------

const MUST_ERHUA = new Set(['小院儿', '胡同儿', '范儿', '老汉儿', '撒欢儿', '寻老礼儿', '妥妥儿', '媳妇儿']);
const NOT_ERHUA = new Set(`虐儿 为儿 护儿 瞒儿 救儿 替儿 有儿 一儿 我儿 俺儿 妻儿 拐儿 聋儿 乞儿 患儿 幼儿 孤儿 婴儿 婴幼儿 连体儿 脑瘫儿 流浪儿 体弱儿 混血儿 蜜雪儿 舫儿 祖儿 美儿 应采儿 可儿 侄儿 孙儿 侄孙儿 女儿 男儿 红孩儿 花儿 虫儿 马儿 鸟儿 猪儿 猫儿 狗儿 少儿`.split(' '));

function isWhitespace(s) {
  return /^\s+$/.test(s);
}

function allCJK(word) {
  let min = Infinity, max = -Infinity;
  for (const ch of word) {
    const cp = ch.codePointAt(0);
    if (cp < min) min = cp;
    if (cp > max) max = cp;
  }
  return min >= 0x4e00 && max <= 0x9fff;
}

function createZhFrontend({ unk = UNK } = {}) {
  const toneModifier = new ToneSandhi();

  function mergeErhua(initials, finals, word, pos) {
    // fix er1
    for (let i = 0; i < finals.length; i++) {
      if (i === finals.length - 1 && word[i] === '儿' && finals[i] === 'er1') finals[i] = 'er2';
    }
    if (!MUST_ERHUA.has(word) && (NOT_ERHUA.has(word) || ['a', 'j', 'nr'].includes(pos))) {
      return [initials, finals];
    }
    if (finals.length !== word.length) return [initials, finals];
    const newI = [];
    const newF = [];
    for (let i = 0; i < finals.length; i++) {
      const phn = finals[i];
      if (i === finals.length - 1 && word[i] === '儿' &&
          (phn === 'er2' || phn === 'er5') &&
          !NOT_ERHUA.has(word.slice(-2)) && newF.length) {
        newF[newF.length - 1] = newF[newF.length - 1].slice(0, -1) + 'R' + lastTone(newF[newF.length - 1]);
      } else {
        newI.push(initials[i]);
        newF.push(phn);
      }
    }
    return [newI, newF];
  }

  return {
    unk,
    __call__(text, withErhua = true) {
      let segCut = segment(String(text));
      segCut = toneModifier.preMergeForModify(segCut);
      const tokens = [];
      for (let [word, pos] of segCut) {
        if (pos === 'x' && allCJK(word)) pos = 'X';
        else if (pos !== 'x' && FRONTEND_PUNC.has(word)) pos = 'x';
        const tk = { text: word, tag: pos, whitespace: '', phonemes: null };
        if (pos === 'x' || pos === 'eng') {
          if (!isWhitespace(word)) {
            if (pos === 'x' && FRONTEND_PUNC.has(word)) tk.phonemes = word;
            tokens.push(tk);
          } else if (tokens.length) {
            tokens[tokens.length - 1].whitespace += word;
          }
          continue;
        } else if (tokens.length && !X_ENG.has(tokens[tokens.length - 1].tag) &&
                   !tokens[tokens.length - 1].whitespace) {
          tokens[tokens.length - 1].whitespace = '/';
        }
        let [subI, subF] = applyIFix(...getInitialsFinalsRaw(word));
        subF = toneModifier.modifiedTone(word, pos, subF);
        if (withErhua) [subI, subF] = mergeErhua(subI, subF, word, pos);
        const phones = [];
        for (let i = 0; i < Math.min(subI.length, subF.length); i++) {
          const c = subI[i], v = subF[i];
          if (c) phones.push(c);
          if (v && (!FRONTEND_PUNC.has(v) || v !== c)) phones.push(v);
        }
        const joined = phones.join('_').replaceAll('_eR', '_er').replaceAll('R', '_R');
        const parts = joined.replace(/(?=\d)/g, '_').split('_');
        tk.phonemes = parts.map(p => Object.prototype.hasOwnProperty.call(ZH_MAP, p) ? ZH_MAP[p] : unk).join('');
        tokens.push(tk);
      }
      const result = tokens.map(tk => (tk.phonemes == null ? unk : tk.phonemes) + tk.whitespace).join('');
      return [result, tokens];
    },
  };
}
return {ZH_MAP, createZhFrontend};
});
__def('mod_rojak',function(){
// Rojak frontend: trilingual EN/MS/ZH (+ Tamil pre-pass) text -> Kokoro v1.1 token ids.
// Port of rojak_g2p.py (Kuih). EN/ZH engines are injected so they can be
// swapped/tested independently; local_layer.localize() is applied afterwards.
const {G2P: MsG2P, stripAccents}=__K.mod_ms_g2p();
const {normalize: msNorm}=__K.mod_ms_norm();
const {enNormalize}=__K.mod_en_norm();
const {romanize, TAMIL_WORDS}=__K.mod_tamil();
const {localize, vocab}=__K.mod_local_layer();
const bmWords=__K.data.bmWords;
const bmAmbiguous=["air","bang","bank","jam","main","para","tin"];
const accentMap={"ah":"ˈa","already":"ɔɹˈɛdi","before":"bəfˈɔ","can":"kˌən","close":"klˈos","confirm":"kənfˈɜm","corner":"kˈɔnə","dah":"dˈa","encik":"ənʧˈɪk","fast":"fˈast","lah":"lˈa","leh":"lˈe","lor":"lˈo","meh":"mˈe","one":"wˈan","or":"ɔ","over":"ˈOvə","semak":"səmˈak","smaller":"smˈɔlə","table":"tˈebᵊl","tak":"tˈak","that":"ðˌæt","the":"ðə","this":"ðˈɪs","up":"ˌʌp","wait":"wˈAt","want":"wˈɔnt"};
const lexE=__K.data.lexE;
const lexEn={"account":"əkˈWnt","actually":"ˈækʧəwəli","add":"ˈæd","added":"ˈædᵻd","admin":"ˈædmˌɪn","again":"əɡˈɛn","agreement":"əɡɹˈimᵊnt","already":"ˌɔlɹˈɛdi","also":"ˈɔlsO","and":"ænd","anyone":"ˈɛniwˌʌn","anything":"ˈɛniθˌɪŋ","anyway":"ˈɛniwˌA","app":"ˈæp","application":"ˌæpləkˈAʃən","apply":"əplˈI","appointment":"əpˈYntmənt","approval":"əpɹˈuvᵊl","approve":"əpɹˈuv","apps":"ˈæps","arrange":"əɹˈAnʤ","at":"æt","available":"əvˈAləbᵊl","awesome":"ˈɔsəm","babirusa":"bˌɑbəɹˈusə","back":"bˈæk","balance":"bˈæləns","banking":"bˈæŋkɪŋ","basic":"bˈAsɪk","basically":"bˈAsəkᵊli","battery":"bˈæɾəɹi","best":"bˈɛst","big":"bˈɪɡ","birthday":"bˈɜɹθdˌA","bonus":"bˈOnəs","book":"bˈʊk","booked":"bˈʊkt","booking":"bˈʊkɪŋ","boss":"bˈɔs","brand":"bɹˈænd","breakfast":"bɹˈɛkfəst","bro":"bɹˈO","budget":"bˈʌʤət","bug":"bˈʌɡ","busy":"bˈɪzi","bye":"bˈI","call":"kˈɔl","called":"kˈɔld","calling":"kˈɔlɪŋ","camera":"kˈæməɹə","cancel":"kˈænsᵊl","cancelled":"kˈænsəld","card":"kˈɑɹd","cash":"kˈæʃ","change":"ʧˈAnʤ","changed":"ʧˈAnʤd","charge":"ʧˈɑɹʤ","charger":"ʧˈɑɹʤəɹ","charges":"ʧˈɑɹʤᵻz","chat":"ʧˈæt","check":"ʧˈɛk","checked":"ʧˈɛkt","checking":"ʧˈɛkɪŋ","claim":"klˈAm","class":"klˈæs","click":"klˈɪk","close":"klˈOs","closed":"klˈOzd","code":"kˈOd","coffee":"kˈɔfi","color":"kˈʌləɹ","colour":"kˈʌləɹ","come":"kˈʌm","comment":"kˈɑmˌɛnt","comments":"kˈɑmˌɛnts","computer":"kəmpjˈuɾəɹ","confirm":"kənfˈɜɹm","confirmation":"kˌɑnfəɹmˈAʃən","confirmed":"kənfˈɜɹmd","congrats":"kənɡɹˈæts","congratulations":"kənɡɹˌæʧəlˈAʃənz","content":"kəntˈɛnt","contract":"kˈɑntɹˌækt","cool":"kˈul","course":"kˈɔɹs","crash":"kɹˈæʃ","creator":"kɹiˈAɾəɹ","customer":"kˈʌstəməɹ","customers":"kˈʌstəməɹz","data":"dˈAɾə","deadline":"dˈɛdlˌIn","deal":"dˈil","delete":"dəlˈit","deleted":"dəlˈitᵻd","deliver":"dəlˈɪvəɹ","delivery":"dəlˈɪvəɹi","design":"dəzˈIn","different":"dˈɪfəɹənt","dinner":"dˈɪnəɹ","director":"dəɹˈɛktəɹ","discount":"dˈɪskˌWnt","done":"dˈʌn","downgrade":"dˈWnɡɹˌAd","download":"dˈWnlˌOd","driver":"dɹˈIvəɹ","early":"ˈɜɹli","easy":"ˈizi","edit":"ˈɛdət","email":"ˈimˌAl","empty":"ˈɛmpti","error":"ˈɛɹəɹ","even":"ˈivən","event":"əvˈɛnt","events":"əvˈɛnts","everybody":"ˈɛvɹibədi","everyone":"ˈɛvɹiwən","everything":"ˈɛvəɹiθˌɪŋ","exchange":"ɪksʧˈAnʤ","expire":"ɪkspˈIəɹ","expired":"ɪkspˈIəɹd","expiry":"ɪkspˈIɹi","facebook":"fˈAsbˌʊk","false":"fˈɔls","fast":"fˈæst","fee":"fˈi","feedback":"fˈidbˌæk","feel":"fˈil","fees":"fˈiz","file":"fˈIl","files":"fˈIlz","fill":"fˈɪl","fine":"fˈIn","finish":"fˈɪnəʃ","first":"fˈɜɹst","flight":"flˈIt","follow":"fˈɑlO","follower":"fˈɑlOəɹ","followers":"fˈɑlOəɹz","for":"fɔɹ","form":"fˈɔɹm","free":"fɹˈi","friday":"fɹˈIdˌA","full":"fˈʊl","gmail":"ʤˈimˌAl","go":"ɡˌO","goal":"ɡˈOl","good":"ɡˈʊd","google":"ɡˈuɡᵊl","grab":"ɡɹˈæb","great":"ɡɹˈAt","group":"ɡɹˈup","groups":"ɡɹˈups","guys":"ɡˈIz","happy":"hˈæpi","hard":"hˈɑɹd","headphones":"hˈɛdfˌOnz","hello":"həlˈO","hi":"hˈI","high":"hˈI","holiday":"hˈɑlədˌA","home":"hˈOm","hour":"ˈWəɹ","hours":"ˈWəɹz","i":"ˈI","important":"ɪmpˈɔɹtᵊnt","in":"ɪn","influencer":"ˈɪnflʊənsəɹ","instagram":"ˈɪnstəɡɹˌæm","insurance":"ɪnʃˈʊɹəns","interest":"ˈɪntɹəst","invalid":"ɪnvˈælɪd","invoice":"ˈɪnvˌYs","is":"ɪz","issue":"ˈɪʃu","issues":"ˈɪʃjuz","it":"ɪt","item":"ˈIɾəm","items":"ˈIɾəmz","job":"ʤˈɑb","just":"ʤˈʌst","keyboard":"kˈibˌɔɹd","know":"nˈO","laptop":"lˈæptˌɑp","last":"lˈæst","late":"lˈAt","later":"lˈAɾəɹ","launch":"lˈɔnʧ","lazada":"ləzˈɑdə","left":"lˈɛft","less":"lˈɛs","lesson":"lˈɛsən","like":"lˈIk","likes":"lˈIks","limit":"lˈɪmət","link":"lˈɪŋk","live":"lˈIv","loading":"lˈOdɪŋ","loan":"lˈOn","login":"lˈɔɡˌɪn","logout":"lˈɔɡˌWt","love":"lˈʌv","low":"lˈO","lunch":"lˈʌnʧ","madam":"mˈædəm","mall":"mˈɔl","manager":"mˈænɪʤəɹ","marketing":"mˈɑɹkəɾɪŋ","maybe":"mˈAbi","meet":"mˈit","meeting":"mˈiɾɪŋ","meetings":"mˈiɾɪŋz","melatonin":"mˌɛlətˈOnən","member":"mˈɛmbəɹ","members":"mˈɛmbəɹz","message":"mˈɛsɪʤ","messages":"mˈɛsɪʤᵻz","mic":"mˈIk","minute":"mˈɪnət","minutes":"mˈɪnəts","monday":"mˈʌndˌA","month":"mˈʌnθ","more":"mˈɔɹ","mouse":"mˈWs","my":"mI","need":"nˈid","network":"nˈɛtwˌɜɹk","new":"nˈu","next":"nˈɛkst","nice":"nˈIs","no":"nˈO","nobody":"nˈObˌɑdi","nope":"nˈOp","nothing":"nˈʌθɪŋ","now":"nˈW","of":"ʌv","offer":"ˈɔfəɹ","office":"ˈɔfəs","offline":"ˌɔflˈIn","okay":"ˌOkˈA","old":"ˈOld","on":"ˌɔn","one":"wˈʌn","online":"ˌɑnlˈIn","only":"ˈOnli","open":"ˈOpᵊn","order":"ˈɔɹdəɹ","orders":"ˈɔɹdəɹz","package":"pˈækɪʤ","paid":"pˈAd","parking":"pˈɑɹkɪŋ","party":"pˈɑɹɾi","password":"pˈæswˌɜɹd","pay":"pˈA","payment":"pˈAmᵊnt","pending":"pˈɛndɪŋ","phone":"fˈOn","photo":"fˈOɾO","picture":"pˈɪkʧəɹ","plan":"plˈæn","plans":"plˈænz","please":"plˈiz","point":"pˈYnt","points":"pˈYnts","positron":"pˈɑzətɹˌɑn","post":"pˈOst","presentation":"pɹˌɛzᵊntˈAʃən","price":"pɹˈIs","printer":"pɹˈɪntəɹ","problem":"pɹˈɑbləm","product":"pɹˈɑdˌʌkt","products":"pɹˈɑdˌʌkts","profile":"pɹˈOfˌIl","promo":"pɹˈOmˌO","promotion":"pɹəmˈOʃən","proposal":"pɹəpˈOzᵊl","quality":"kwˈɑləɾi","quotation":"kwˌOtˈAʃən","rate":"ɹˈAt","rates":"ɹˈAts","rating":"ɹˈAɾɪŋ","really":"ɹˈiᵊli","receipt":"ɹəsˈit","receive":"ɹəsˈiv","received":"ɹəsˈivd","refund":"ɹəfˈʌnd","register":"ɹˈɛʤəstəɹ","reject":"ɹəʤˈɛkt","remind":"ɹəmˈInd","reminder":"ɹəmˈIndəɹ","remove":"ɹəmˈuv","renew":"ɹənˈu","renewal":"ɹənˈuəl","reply":"ɹəplˈI","report":"ɹəpˈɔɹt","reports":"ɹəpˈɔɹts","restart":"ɹistˈɑɹt","result":"ɹəzˈʌlt","results":"ɹəzˈʌlts","return":"ɹətˈɜɹn","review":"ɹəvjˈu","reward":"ɹəwˈɔɹd","rewards":"ɹəwˈɔɹdz","rider":"ɹˈIdəɹ","right":"ɹˈIt","risk":"ɹˈɪsk","room":"ɹˈum","router":"ɹˈWɾəɹ","sad":"sˈæd","safe":"sˈAf","sales":"sˈAlz","same":"sˈAm","saturday":"sˈæɾəɹdˌA","save":"sˈAv","saved":"sˈAvd","schedule":"skˈɛʤˌul","screen":"skɹˈin","screenshot":"skɹˈinʃˌɑt","second":"sˈɛkənd","see":"sˈi","selfie":"sˈɛlfi","send":"sˈɛnd","sent":"sˈɛnt","service":"sˈɜɹvəs","session":"sˈɛʃən","setting":"sˈɛɾɪŋ","settings":"sˈɛɾɪŋz","settle":"sˈɛɾᵊl","settled":"sˈɛɾᵊld","share":"ʃˈɛɹ","shop":"ʃˈɑp","shopee":"ʃˈɑpi","shopping":"ʃˈɑpɪŋ","sign":"sˈIn","signal":"sˈɪɡnᵊl","signature":"sˈɪɡnəʧəɹ","simple":"sˈɪmpəl","sir":"sˌɜɹ","sis":"sˈɪs","size":"sˈIz","slot":"slˈɑt","slow":"slˈO","small":"smˈɔl","so":"sˌO","someone":"sˈʌmwˌʌn","something":"sˈʌmθˌɪŋ","soon":"sˈun","sorry":"sˈɔɹi","speaker":"spˈikəɹ","staff":"stˈæf","start":"stˈɑɹt","status":"stˈAɾəs","still":"stˈɪl","stock":"stˈɑk","stop":"stˈɑp","stories":"stˈɔɹiz","story":"stˈɔɹi","stream":"stɹˈim","streaming":"stɹˈimɪŋ","style":"stˈIl","submission":"səbmˈɪʃən","submit":"səbmˈɪt","subscription":"səbskɹˈɪpʃən","sunday":"sˈʌndˌA","support":"səpˈɔɹt","sure":"ʃˈʊɹ","survey":"sˈɜɹvˌA","system":"sˈɪstəm","talk":"tˈɔk","target":"tˈɑɹɡət","team":"tˈim","telegram":"tˈɛləɡɹˌæm","test":"tˈɛst","testing":"tˈɛstɪŋ","thank":"θˈæŋk","thanks":"θˈæŋks","the":"ði","they":"ðA","think":"θˈɪŋk","three":"θɹˈi","thursday":"θˈɜɹzdˌA","tiktok":"tˈɪktˌɑk","time":"tˈIm","to":"tu","today":"tədˈA","tomorrow":"təmˈɑɹO","tonight":"tənˈIt","total":"tˈOɾᵊl","traffic":"tɹˈæfɪk","training":"tɹˈAnɪŋ","transfer":"tɹˈænsfəɹ","trending":"tɹˈɛndɪŋ","trial":"tɹˈIᵊl","trip":"tɹˈɪp","true":"tɹˈu","tuesday":"tˈuzdˌA","two":"tˈu","up":"ˌʌp","update":"ˈʌpdˌAt","updated":"ˈʌpdˌAɾᵻd","upgrade":"ˈʌpɡɹˌAd","upload":"ˈʌplˌOd","urgent":"ˈɜɹʤənt","user":"jˈuzəɹ","username":"jˈuzəɹnˌAm","users":"jˈuzəɹz","valid":"vˈælɪd","very":"vˈɛɹi","viral":"vˈIɹəl","voice":"vˈYs","voucher":"vˈWʧəɹ","wait":"wˈAt","want":"wˈɑnt","way":"wˈA","we":"wi","website":"wˈɛbsˌIt","wednesday":"wˈɛnzdˌA","week":"wˈik","weekday":"wˈikdˌA","weekend":"wˈikˌɛnd","welcome":"wˈɛlkəm","whatsapp":"wˈʌtsˌæp","wifi":"wˈIfˌI","work":"wˈɜɹk","wrong":"ɹˈɔŋ","yeah":"jˈɛə","year":"jˈɪɹ","yes":"jˈɛs","yesterday":"jˈɛstəɹdˌA","yet":"jˈɛt","you":"ju","your":"jʊɹ","youtube":"jˈutˌub","zoom":"zˈum"};
const lexX={"ok":"OkA","saudara":"sawdara","saudari":"sawdari","haiwan":"hajwan","saiz":"sajz","taufan":"tawfan","aurat":"awrat","maulud":"mawlud","laika":"lajka","pukul":"pukul","allah":"allah","insya":"inʃa","insyaallah":"inʃaʔallah","assalamualaikum":"asalamuʔalajkum","waalaikumussalam":"waʔalajkumusalam","alhamdulillah":"alhamdulillah","bismillah":"bismillah","rm":"riŋɡit","malaysia":"məlejsia","malaysian":"məlejsian","kuala":"kuala","lumpur":"lumpor","celsius":"selsius"};

const LANG_PAD = 0, LANG_EN = 1, LANG_MS = 2, LANG_ZH = 3;
const LANG_NAME = { 1: 'EN', 2: 'MS', 3: 'ZH' };
const UNK = '❓';
const SPACE_ID = vocab[' '];

const PARTICLES = {
  lah:'lˈa', leh:'lˈɛ', lor:'lˈɔ', meh:'mˈe', ah:'ˈa', hor:'hˈɔ', wor:'wˈɔ',
  mah:'mˈa', wah:'wˈa', aiyo:'ˈIjˈɔ', aiyah:'ˈIjˈa', alamak:'ˌalamˈaʔ', dah:'dˈa',
};
const PARTICLE_RE = [
  [/^la+h*$/i, 'lah'], [/^le+h+$/i, 'leh'], [/^lo+r+h*$/i, 'lor'],
  [/^me+h+$/i, 'meh'], [/^a+h+$/i, 'ah'], [/^ho+r+$/i, 'hor'],
  [/^wo+r+$/i, 'wor'], [/^ma+h+$/i, 'mah'], [/^wa+h+$/i, 'wah'],
  [/^aiy(?:o(?:yo)*|a)h?$/i, null], [/^alamak$/i, 'alamak'], [/^dah$/i, 'dah'],
];
const ONE_PARTICLE = 'wˈan';
const ONE_BLOCK_PREV = new Set('this that the a an which no any every each another only just last next first second one which whose my your his her our their its who what'.split());
const CAN_OR_NOT = ['can', 'or', 'not'];
const CAN_OR_NOT_PH = 'kˈæn ɔ nˈɑt';

const LOCAL_EN = {
  sian:'sjˈɛn', shiok:'ʃjˈɔʔ', kiasu:'kjˈasu', kiasi:'kjˈasi', paiseh:'pˈIsˈe', walao:'wˈalˈW',
  sibeh:'sˈibˈe', chope:'ʧˈop', steady:'stˈɛdi', sia:'sˈja',
  ringgit:'ɹˈɪŋɡɪt', sen:'sˈɛn',
  wifi:'wˈIfˌI', sanitiser:'sˈænɪtˌIzəɹ', sanitizer:'sˈænɪtˌIzəɹ', whatsapp:'wˈɑtsˌæp',
  aircond:'ˈɛɹkˌɑnd', ms:'mˈɪz', mr:'mˈɪstəɹ', grab:'ɡɹˈæb',
  tv:'tˌivˈi', shopee:'ʃˈɑpi', foodpanda:'fˈudpˌændə', carpark:'kˈɑɹpˌɑɹk',
  maybank:'mˈAbˌæŋk', lazada:'lɑzˈɑdɑ',
};
const MS_WORD_OVERRIDES = { mee:'mi', bank:'baŋk', klik:'klik', stok:'stok', trak:'trak', plak:'plak', poster:'postər' };
const LETTERS = {
  a:'ˈA',b:'bˈi',c:'sˈi',d:'dˈi',e:'ˈi',f:'ˈɛf',g:'ʤˈi',h:'ˈAʧ',i:'ˈI',j:'ʤˈA',
  k:'kˈA',l:'ˈɛl',m:'ˈɛm',n:'ˈɛn',o:'ˈO',p:'pˈi',q:'kjˈu',r:'ˈɑr',s:'ˈɛs',t:'tˈi',
  u:'jˈu',v:'vˈi',w:'dˈʌbəljˌu',x:'ˈɛks',y:'wˈI',z:'zˈɛd',
};
const ZH_UNIT_CHARS = new Set([...'点分秒个人次年月日号块元岁天周楼倍位只条张本件岁万千百亿度号％%']);
const ZH_LIANG_NEXT = new Set([...'个位张次天只条块点件本']);

const PUNCT_MAP = {
  '。':'.','．':'.','、':',','，':',','；':';','：':':','？':'?','！':'!',
  '「':'“','」':'”','『':'“','』':'”','《':'“','》':'”','【':'“','】':'”','（':'(','）':')',
  '“':'“','”':'”','‘':"'",'’':"'",'—':'—','–':'—','…':'…','⋯':'…','·':',','､':',','｡':'.',
  '.':'.',',':',',';':';',':':':','?':'?','!':'!','"':'"','(':'(',')':')','[':'(',']':')',
};
const VOCAB_PUNCT = new Set([...';:,.!?—…"“”()']);
const SYMBOL_WORDS = {
  '&':['and','dan','和'], '+':['plus','campur','加'], '@':['at','di','在'],
  '=':['equals','sama dengan','等于'], '%':['percent','peratus','百分之'],
};
const IGNORED_SYMBOLS = new Set([...'#*~_|\\<>{}^`']);

// Alternation order is load-bearing (money > time > date > phone > pct > ord > range > num > han > word).
const TOKEN_RE = new RegExp([
  '(?<money>(?:RM|rm|Rm|US\\$|USD|SGD|S\\$|\\$)\\s?\\d[\\d,]*(?:\\.\\d+)?)',
  '(?<time>(?<![\\d:.])\\d{1,2}:\\d{2}(?::\\d{2})?\\s?(?:[AaPp]\\.[Mm]\\.|[AaPp][Mm])?(?![A-Za-z\\d])|(?<![\\d:.])\\d{1,2}\\s?(?:[AaPp]\\.[Mm]\\.|[AaPp][Mm])(?![A-Za-z]))',
  '(?<date>(?<!\\d)\\d{1,2}\\/\\d{1,2}\\/\\d{2,4}(?!\\d)|(?<!\\d)\\d{4}-\\d{2}-\\d{2}(?!\\d))',
  '(?<phone>(?<![\\d.])\\+?\\d{2,4}[- ]\\d{3,4}[- ]\\d{3,5}(?![\\d])|(?<![\\d.])\\+?\\d{2,4}-\\d{6,9}(?![\\d]))',
  '(?<pct>\\d[\\d,]*(?:\\.\\d+)?\\s?%)',
  '(?<ord>\\d+(?:st|nd|rd|th)(?![A-Za-z]))',
  '(?<range>\\d+(?:\\.\\d+)?\\s?[-–]\\s?\\d+(?:\\.\\d+)?(?![\\d]))',
  '(?<num>\\d[\\d,]*(?:\\.\\d+)?(?:km\\/h|km|kg|cm|mm|ml|mg)?)',
  '(?<han>[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]+)',
  '(?<word>[A-Za-z\\u00c0-\\u00d6\\u00d8-\\u00f6\\u00f8-\\u00ff]+(?:[\'’][A-Za-z]+)*)',
  '(?<space>\\s+)',
  '(?<other>.)',
].join('|'), 'gu');

const ZH_DIG = '零一二三四五六七八九';

function zhDigits(s) {
  return [...s].map((c) => (c >= '0' && c <= '9' ? ZH_DIG[+c] : '')).join('');
}
function zhUnder10000(n, first, liangUnits = true) {
  const d = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
  const units = ['千', '百', '十', ''];
  const out = [];
  let started = false, zero = false;
  for (let i = 0; i < 4; i++) {
    const x = d[i], u = units[i];
    if (x === 0) { if (started) zero = true; continue; }
    if (zero) { out.push('零'); zero = false; }
    if (x === 1 && u === '十' && !started && first) out.push('十');
    else if (x === 2 && (u === '千' || u === '百') && liangUnits) out.push('两' + u);
    else out.push(ZH_DIG[x] + u);
    started = true;
  }
  return out.join('');
}
function zhInt(nIn, liang = false) {
  let n = Math.trunc(nIn);
  if (n === 0) return '零';
  if (n >= 1e12) return zhDigits(String(n));
  const yi = Math.floor(n / 1e8), wan = Math.floor(n / 1e4) % 1e4, ge = n % 1e4;
  let out = '';
  if (yi) out += (yi === 2 ? '两' : yi < 1e4 ? zhUnder10000(yi % 1e4, true) : zhInt(yi)) + '亿';
  if (wan) {
    if (out && wan < 1e3) out += '零';
    out += (wan === 2 ? '两' : zhUnder10000(wan, !out)) + '万';
  }
  if (ge) {
    if (out && (ge < 1e3 || !wan)) out += '零';
    out += zhUnder10000(ge, !out);
  }
  if (n === 2 && liang) return '两';
  return out;
}
function zhNumber(s, nxt = '') {
  s = s.replace(/,/g, '');
  if (s.includes('.')) { const i = s.indexOf('.'); return zhInt(parseInt(s.slice(0, i) || '0', 10)) + '点' + zhDigits(s.slice(i + 1)); }
  if ((s.length > 1 && s[0] === '0') || s.length >= 8) return zhDigits(s);
  return zhInt(parseInt(s, 10), ZH_LIANG_NEXT.has([...nxt][0] || ''));
}
function zhMoney(t) {
  const m = t.trim().match(/^(RM|rm|Rm|US\$|USD|SGD|S\$|\$)/);
  const cur = m[1].toUpperCase();
  const amt = t.trim().slice(m[0].length).replace(/[^\d.]/g, '');
  const [unit, sub] = ({ RM:['令吉','仙'], 'US$':['美元','美分'], USD:['美元','美分'],
    SGD:['新币','仙'], 'S$':['新币','仙'], '$':['元','分'] })[cur];
  let w, sen;
  if (amt.includes('.')) { const i = amt.indexOf('.'); w = parseInt(amt.slice(0, i) || '0', 10); sen = parseInt((amt.slice(i + 1) + '00').slice(0, 2), 10); }
  else { w = parseInt(amt || '0', 10); sen = 0; }
  let out = '';
  if (w) out += zhInt(w, true) + unit;
  if (sen) { if (w && sen < 10) out += '零'; out += zhInt(sen) + sub; }
  return out || '零' + unit;
}
function zhTime(t) {
  const m = t.trim().match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s?([AaPp])?\.?[Mm]?\.?/);
  const h = parseInt(m[1], 10), mi = parseInt(m[2] || '0', 10), ap = (m[3] || '').toLowerCase();
  let pre = '';
  if (ap === 'a') pre = (h === 12 || h < 6) ? '凌晨' : '早上';
  else if (ap === 'p') pre = h === 12 ? '中午' : (h < 6 ? '下午' : '晚上');
  let out = pre + zhInt(h, true) + '点';
  if (mi === 30) out += '半';
  else if (mi) out += (mi < 10 ? '零' : '') + zhInt(mi) + '分';
  return out;
}
function zhDate(t) {
  const m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  let d, mo, y;
  if (m) [, d, mo, y] = m; else [y, mo, d] = t.split('-');
  if (y.length === 2) y = '20' + y;
  return zhDigits(y) + '年' + zhInt(parseInt(mo, 10)) + '月' + zhInt(parseInt(d, 10)) + '日';
}

const isUpper = (s) => s !== s.toLowerCase() && s === s.toUpperCase();
const isAlpha = (s) => /^\p{L}+$/u.test(s);
const has = (o, k) => Object.hasOwn(o, k);

class RojakG2P {
  constructor({ accentLayer = 'particles', strictOov = false, zhGe4 = false, msFinalK = 'glottal',
               enEngine, zhEngine, tamil = false } = {}) {
    this.accentLayer = accentLayer;
    this.strictOov = strictOov;
    this.zhGe4 = zhGe4;
    this.msFinalK = msFinalK;
    this.tamil = tamil;
    this.enEngine = enEngine;
    this.zhEngine = zhEngine;
    this.zhVersion = '1.1';
    this.ms = new MsG2P({ vocab, lexE, lexX, lexEn }, { stress: false, r: 'r', diph: 'glide', final_a: 'a' });
    this.bmLexicon = new Set(bmWords);
    if (tamil) for (const w of TAMIL_WORDS) this.bmLexicon.add(w);
    this.bmAmbiguous = new Set(bmAmbiguous);
    this.accentMap = accentMap;
    this._enKnownCache = new Map();
  }

  enKnown(w) {
    if (!this.enEngine) return false;
    const c = this._enKnownCache.get(w);
    if (c !== undefined) return c;
    const G = this.enEngine.lexicon?.golds || {};
    const S = this.enEngine.lexicon?.silvers || {};
    const hit = (x) => has(G, x) || has(S, x);
    const cands = [w];
    const dbl = (x) => (x.length >= 3 && x[x.length - 1] === x[x.length - 2] ? [x.slice(0, -1)] : []);
    if (w.endsWith('s') && w.length > 3) cands.push(...(w.endsWith('es') ? [w.slice(0, -2), w.slice(0, -1)] : [w.slice(0, -1)]));
    if (w.endsWith('ed') && w.length > 4) { const st = w.slice(0, -2); cands.push(st, st + 'e', ...dbl(st)); }
    if (w.endsWith('ing') && w.length > 5) { const st = w.slice(0, -3); cands.push(st, st + 'e', ...dbl(st)); }
    if (w.endsWith('ly') && w.length > 4) cands.push(w.slice(0, -2));
    if (w.endsWith('er') && w.length > 4) { const st = w.slice(0, -2); cands.push(st, st + 'e', ...dbl(st)); }
    if (w.endsWith("'s") || w.endsWith('’s')) cands.push(w.slice(0, -2));
    const r = cands.some((x) => x && hit(x));
    this._enKnownCache.set(w, r);
    return r;
  }

  usVariant(w) {
    for (const [a, b] of [['isation','ization'],['ise','ize'],['iser','izer'],['ised','ized'],
                          ['ising','izing'],['ises','izes'],['our','or'],['ours','ors'],
                          ['tre','ter'],['ogue','og'],['lled','led'],['lling','ling']]) {
      if (w.endsWith(a) && w.length > a.length + 1) {
        const v = w.slice(0, -a.length) + b;
        if (this.enKnown(v)) return v;
      }
    }
    return null;
  }

  particleOf(w) {
    const lw = w.toLowerCase();
    if (has(PARTICLES, lw)) return lw;
    if (lw === 'la') return 'lah';
    for (const [rx, canon] of PARTICLE_RE) {
      if (rx.test(lw)) return canon === null ? (lw.startsWith('aiyo') ? 'aiyo' : 'aiyah') : canon;
    }
    return null;
  }

  msAffixHit(w) {
    for (const suf of ['', 'kan', 'an', 'i', 'nya', 'lah', 'kah']) {
      if (suf && !w.endsWith(suf)) continue;
      const base = w.slice(0, w.length - suf.length);
      for (const pre of ['', 'me', 'mem', 'men', 'meng', 'meny', 'ber', 'di', 'ter',
                         'pe', 'pem', 'pen', 'peng', 'se', 'ke', 'per']) {
        if (pre && !base.startsWith(pre)) continue;
        const root = base.slice(pre.length);
        if (root.length >= 4 && this.bmLexicon.has(root) && (pre || suf)) return root;
        if (pre.startsWith('me') || pre.startsWith('pe')) {
          for (const add of ['k','p','t','s']) {
            const r2 = add + root;
            if (r2.length >= 4 && this.bmLexicon.has(r2) && (pre || suf)) return r2;
          }
        }
      }
    }
    return null;
  }

  classifyWord(tok) {
    const lw = tok.toLowerCase().replace(/’/g, "'");
    const base = lw.replace(/^'+|'+$/g, '');
    if (has(PARTICLES, stripAccents(base)) || this.particleOf(base)) return ['PART', 'particle'];
    if (has(LOCAL_EN, base) || (base.endsWith('s') && has(LOCAL_EN, base.slice(0, -1)))) return ['LOCAL', 'singlish-lex'];
    if (this.bmAmbiguous.has(base)) return ['AMB', 'ambiguous-ms/en'];
    if (this.bmLexicon.has(base)) return ['MS', 'bm-lexicon'];
    if (this.enKnown(base)) return ['EN', 'en-dict'];
    const us = this.usVariant(base);
    if (us) return ['EN', 'en-dict(us-spelling ' + us + ')'];
    const r = this.msAffixHit(base);
    if (r) return ['MS', 'bm-affix(' + r + ')'];
    return ['UNK', 'unknown'];
  }

  // Inference path: split into sentences, double-pass (spoken_text -> g2p),
  // apply the local phoneme layer, return one token-id array per sentence.
  ids(text) {
    const [sp] = this.spokenText(text);
    const o = this.g2p(sp);
    const [ids] = localize(o.ids, o.lang_ids);
    const out = [];
    // Model context is 512 tokens (including boundary zeros).
    if (ids.length <= 510) return ids.length > 2 ? [ids] : [];
    let start = 1;
    while (start < ids.length - 1) {
      let end = Math.min(start + 500, ids.length - 1);
      if (end < ids.length - 1) {
        for (let k = end; k > start + 100; k--) {
          if (ids[k] === SPACE_ID || ids[k] === vocab[','] || ids[k] === vocab['.']) { end = k + 1; break; }
        }
      }
      const piece = [0, ...ids.slice(start, end), 0];
      if (piece.length > 2) out.push(piece);
      start = end;
    }
    return out;
  }

  g2p(text) {
    const trace = [], errors = [], warnings = [];
    const raw = String(text || '');
    const norm = raw.normalize('NFKC');
    const src = this.tamil ? romanize(norm) : norm;
    if (src !== raw) trace.push({ step: 'nfkc', from: raw, to: src });
    const items = this.tokenize(src, warnings, trace);
    this.resolveLangs(items, trace);
    const segs = this.expandAndSegment(items, trace, errors, warnings);
    const out = this.render(segs, trace, errors, warnings);
    return { text, ...out, trace, errors, warnings };
  }

  // Words actually spoken (numbers/RM/symbols expanded per span language).
  spokenText(text) {
    const trace = [], errors = [], warnings = [];
    const raw = String(text || '');
    const norm = raw.normalize('NFKC');
    const src = this.tamil ? romanize(norm) : norm;
    const items = this.tokenize(src, warnings, trace);
    this.resolveLangs(items, trace);
    this.expandAndSegment(items, trace, errors, warnings);
    const flat = this._lastFlat;
    const out = [];
    let prev = null;
    for (const f of flat) {
      const t = f.t;
      if (t === 'sp') out.push(' ');
      else if (t === 'punct') out.push(f.text);
      else {
        if (prev === 'word' && t === 'word' && out.length && out[out.length - 1] !== ' ') out.push(' ');
        out.push(f.text);
      }
      prev = t;
    }
    let s = out.join('').replace(/ {2,}/g, ' ').trim();
    const full = { ',': '，', '.': '。', '?': '？', '!': '！', ';': '；', ':': '：' };
    s = s.replace(/(?<=[\u4e00-\u9fff]) ?([,.?!;:])/g, (_, p) => full[p]);
    return [s, errors];
  }

  tokenize(s, warnings, trace) {
    const items = [];
    for (const m of s.matchAll(TOKEN_RE)) {
      const k = Object.keys(m.groups).find((g) => m.groups[g] !== undefined) || 'other';
      const t = m[0];
      if (k === 'space') items.push({ kind: 'space', text: ' ' });
      else if (k === 'han') items.push({ kind: 'han', text: t, lang: LANG_ZH });
      else if (k === 'word') items.push({ kind: 'word', text: t });
      else if (['money','time','date','phone','pct','ord','range','num'].includes(k)) items.push({ kind: 'num', sub: k, text: t });
      else {
        const ch = t;
        if (has(PUNCT_MAP, ch)) {
          const p = PUNCT_MAP[ch];
          if (!VOCAB_PUNCT.has(ch) && ch !== p) trace.push({ step: 'punct_map', from: ch, to: p });
          if (p === "'") { warnings.push({ type: 'apostrophe_ignored', text: ch }); continue; }
          items.push({ kind: 'punct', text: p });
        } else if (ch === '-' || ch === '/') items.push({ kind: 'space', text: ' ' });
        else if (has(SYMBOL_WORDS, ch)) items.push({ kind: 'symbol', text: ch });
        else {
          const cat = /\p{C}|\p{S}/u.test(ch) ? 'S' : (/\p{P}/u.test(ch) ? 'P' : 'L');
          const type = (IGNORED_SYMBOLS.has(ch) || cat === 'S' || cat === 'C') ? 'ignored_symbol'
            : cat === 'P' ? 'ignored_punct' : 'ignored_char';
          warnings.push({ type, text: ch, codepoint: 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') });
        }
      }
    }
    const out = [];
    for (const it of items) {
      if (it.kind === 'punct' && out.length && out[out.length - 1].kind === 'punct') {
        const a = out[out.length - 1].text, b = it.text;
        if (a === b && '.!?,'.includes(a)) { out[out.length - 1].run = (out[out.length - 1].run || 1) + 1; continue; }
        if (a === '…' && b === '.') continue;
      }
      out.push(it);
    }
    for (const it of out) if (it.kind === 'punct' && (it.run || 1) >= 3 && it.text === '.') it.text = '…';
    return out;
  }

  static prevNonspace(items, i) { let j = i - 1; while (j >= 0 && items[j].kind === 'space') j--; return j; }
  static nextNonspace(items, i) { let j = i + 1; while (j < items.length && items[j].kind === 'space') j++; return j; }
  itemLang(it) {
    if (it.kind === 'han') return LANG_ZH;
    if (it.kind === 'word') {
      const lab = it.label;
      if (lab === 'MS') return LANG_MS;
      return lab === 'OOV' ? LANG_MS : LANG_EN;
    }
    return null;
  }
  ctxLang(items, i) {
    const n = items.length, prv = i > 0 ? items[i - 1] : null, nxt = i + 1 < n ? items[i + 1] : null;
    if (nxt && nxt.kind === 'han' && ZH_UNIT_CHARS.has([...nxt.text][0])) return [LANG_ZH, 'followed-by-zh-unit'];
    if (prv && prv.kind === 'han') return [LANG_ZH, 'adjacent-to-han'];
    for (const step of [-1, 1]) {
      let j = i + step;
      while (j >= 0 && j < n) {
        if (items[j].kind === 'punct' && '.!?;,:…'.includes(items[j].text)) break;
        const lg = this.itemLang(items[j]);
        if (lg !== null) return [lg, 'nearest-' + (step < 0 ? 'prev' : 'next')];
        j += step;
      }
    }
    return [LANG_EN, 'default-en'];
  }

  resolveLangs(items, trace) {
    const n = items.length;
    const words = items.map((it, i) => it.kind === 'word' ? i : -1).filter((i) => i >= 0);
    for (const i of words) {
      const it = items[i], tok = it.text, lw = tok.toLowerCase();
      if (lw === 'rm') { it.label = 'RM'; it.why = 'ringgit-abbrev'; }
      else if (tok.length >= 2 && isUpper(tok) && isAlpha(tok) && !this.particleOf(tok) &&
               !this.bmLexicon.has(lw) && !this.enKnown(lw) && !has(LOCAL_EN, lw)) {
        it.label = 'ACR'; it.why = 'acronym-letters';
      } else if (tok.length === 1 && lw !== 'a' && lw !== 'i' && isAlpha(tok)) {
        it.label = 'ACR'; it.why = 'single-letter';
      } else [it.label, it.why] = this.classifyWord(tok);
    }
    for (let idx = 0; idx < words.length; idx++) {
      const i = words[idx], it = items[i];
      if (it.text.toLowerCase() === 'one' && it.label !== 'PART') {
        let j = i + 1;
        while (j < n && items[j].kind === 'space') j++;
        const final = j >= n || items[j].kind === 'punct';
        const prev = idx > 0 ? items[words[idx - 1]].text.toLowerCase() : '';
        if (final && prev && !ONE_BLOCK_PREV.has(prev) && !/^\d$/.test(prev) && words[idx - 1] === RojakG2P.prevNonspace(items, i)) {
          it.label = 'PART'; it.why = 'sentence-final-one'; it.particle_key = 'one';
        }
      }
    }
    for (let idx = 0; idx < words.length - 2; idx++) {
      const a = items[words[idx]], b = items[words[idx + 1]], c = items[words[idx + 2]];
      if ([a.text.toLowerCase(), b.text.toLowerCase(), c.text.toLowerCase()].join('|') === CAN_OR_NOT.join('|') &&
          words[idx + 1] === RojakG2P.nextNonspace(items, words[idx]) &&
          words[idx + 2] === RojakG2P.nextNonspace(items, words[idx + 1])) {
        a.label = 'PHRASE'; a.why = 'can-or-not'; a.phrase = 3;
        b.label = 'SKIP'; b.skip = true;
        c.label = 'SKIP'; c.skip = true;
      }
    }
    for (const i of words) {
      const it = items[i];
      if (it.label !== 'AMB' && it.label !== 'UNK') continue;
      const nb = [];
      for (const step of [-1, 1]) {
        let j = i + step;
        while (j >= 0 && j < n && ['space','num','symbol'].includes(items[j].kind)) j += step;
        nb.push(j >= 0 && j < n && items[j].kind === 'word' ? items[j].label : null);
      }
      if (nb.includes('MS')) { it.label = 'MS'; it.why += '->ms(context ' + nb + ')'; }
      else if (it.label === 'AMB') { it.label = 'EN'; it.why += '->en(context ' + nb + ')'; }
      else { it.label = 'OOV'; it.why = 'unknown-word(context ' + nb + ')'; }
    }
    for (const i of words) {
      const it = items[i];
      if (!it.skip) trace.push({ step: 'classify', word: it.text, label: it.label, why: it.why });
    }
    for (let i = 0; i < n; i++) {
      const it = items[i];
      if (it.kind !== 'num' && it.kind !== 'symbol') continue;
      const [lg, why] = this.ctxLang(items, i);
      it.lang = lg;
      trace.push({ step: 'number_lang', text: it.text, lang: LANG_NAME[lg], why });
    }
  }

  expandNum(it, nxtText, lang) {
    const t = it.text, sub = it.sub;
    if (lang === LANG_ZH) {
      if (sub === 'money') return zhMoney(t);
      if (sub === 'time') return zhTime(t);
      if (sub === 'date') return zhDate(t);
      if (sub === 'phone') return zhDigits(t.replace(/\D/g, ''));
      if (sub === 'pct') return '百分之' + zhNumber(t.replace(/%\s*$/, '').trim());
      if (sub === 'ord') return '第' + zhNumber(t.replace(/\D/g, ''));
      if (sub === 'range') { const [a, b] = t.split(/\s?[-–]\s?/); return zhNumber(a) + '到' + zhNumber(b); }
      const m = t.match(/^([\d,]*\.?\d+)(km\/h|km|kg|cm|mm|ml|mg)?$/);
      const val = m ? m[1] : t, unit = m ? m[2] : null;
      const units = { km:'公里', kg:'公斤', cm:'厘米', mm:'毫米', ml:'毫升', mg:'毫克', 'km/h':'公里每小时' };
      if (/^\d{4}$/.test(val) && [...nxtText][0] === '年') return zhDigits(val);
      return zhNumber(val, nxtText) + (units[unit || ''] || '');
    }
    let s = t;
    if (sub === 'time' && !s.includes(':')) s = s.replace(/^(\d{1,2})/, '$1:00');
    if (sub === 'phone' || (sub === 'num' && /^(0\d+|\d{8,})$/.test(s.replace(/,/g, '')))) {
      const names = lang === LANG_MS
        ? ['kosong','satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan']
        : ['zero','one','two','three','four','five','six','seven','eight','nine'];
      return [...s.replace(/\D/g, '')].map((c) => names[+c]).join(' ');
    }
    if (sub === 'range') {
      const [a, b] = s.split(/\s?[-–]\s?/);
      return this.normText(a, lang) + (lang === LANG_MS ? ' hingga ' : ' to ') + this.normText(b, lang);
    }
    return this.normText(s, lang);
  }
  normText(t, lang) { return lang === LANG_MS ? msNorm(t) : enNormalize(t); }

  expandAndSegment(items, trace, errors, warnings) {
    const n = items.length, flat = [];
    for (let i = 0; i < n; i++) {
      const it = items[i], k = it.kind;
      if (k === 'space') flat.push({ t: 'sp' });
      else if (k === 'punct') flat.push({ t: 'punct', text: it.text });
      else if (k === 'han') flat.push({ t: 'han', text: it.text });
      else if (k === 'num' || k === 'symbol') {
        const lang = it.lang;
        const nxtText = i + 1 < n && items[i + 1].kind === 'han' ? items[i + 1].text : '';
        let txt;
        if (k === 'symbol') txt = SYMBOL_WORDS[it.text][lang - 1];
        else {
          try { txt = this.expandNum(it, nxtText, lang); }
          catch (e) { errors.push({ type: 'number_parse', text: it.text, detail: String(e) }); continue; }
        }
        trace.push({ step: 'number_expand', text: it.text, lang: LANG_NAME[lang], to: txt });
        if (lang === LANG_ZH) flat.push({ t: 'han', text: txt });
        else {
          for (const w of txt.match(/[A-Za-z\u00c0-\u00ff]+(?:['’][A-Za-z]+)?/g) || []) {
            flat.push({ t: 'word', text: w,
              label: lang === LANG_MS ? 'MS' : (has(LOCAL_EN, w.toLowerCase()) ? 'LOCAL' : 'EN'),
              why: 'number-expansion', forced: true });
          }
        }
      } else if (k === 'word') {
        if (it.skip) continue;
        flat.push({ t: 'word', text: it.text, label: it.label, why: it.why,
          particle_key: it.particle_key, phrase: it.phrase });
      }
    }
    for (let j = 0; j < flat.length; j++) {
      const f = flat[j];
      if (f.t !== 'word' || f.label !== 'RM') continue;
      let lg = LANG_EN;
      for (const step of [-1, 1]) {
        let q = j + step, found = null;
        while (q >= 0 && q < flat.length) {
          const ff = flat[q];
          if (ff.t === 'punct') break;
          if (ff.t === 'han') { found = LANG_ZH; break; }
          if (ff.t === 'word' && ff.label !== 'RM') { found = ff.label === 'MS' ? LANG_MS : LANG_EN; break; }
          q += step;
        }
        if (found) { lg = found; break; }
      }
      flat[j] = lg === LANG_ZH ? { t: 'han', text: '令吉' }
        : { t: 'word', text: 'ringgit', label: 'LOCAL', why: 'RM', forced: true };
    }
    const segs = [];
    let cur = null;
    this._lastFlat = flat;
    const close = () => { if (cur !== null) { segs.push(cur); cur = null; } };
    for (const f of flat) {
      const t = f.t;
      if (t === 'sp') { if (cur && cur.type === 'span' && cur.lang !== LANG_ZH) cur.gap = true; continue; }
      if (t === 'punct') { close(); segs.push({ type: 'punct', text: f.text }); continue; }
      if (t === 'han') {
        if (cur && cur.type === 'span' && cur.lang === LANG_ZH) { cur.text += f.text; continue; }
        close(); cur = { type: 'span', lang: LANG_ZH, text: f.text }; continue;
      }
      const lab = f.label;
      if (lab === 'PART' || lab === 'PHRASE') {
        close(); segs.push({ type: 'span', lang: LANG_EN, particle: true, words: [f] }); continue;
      }
      const lang = (lab === 'MS' || lab === 'OOV') ? LANG_MS : LANG_EN;
      if (lab === 'OOV' && this.strictOov) errors.push({ type: 'oov_word', text: f.text, detail: 'unknown Latin word (strict_oov)' });
      if (cur && cur.type === 'span' && cur.lang === lang && !cur.particle) cur.words.push(f);
      else { close(); cur = { type: 'span', lang, words: [f] }; }
    }
    close();
    return segs;
  }

  render(segs, trace, errors, warnings) {
    const spans = [], pieces = [];
    let openQ = false;
    for (const s of segs) {
      if (s.type === 'punct') {
        const p = s.text;
        let kind = 'punct';
        if (p === '"') { kind = openQ ? 'close' : 'open'; openQ = !openQ; }
        else if (p === '“' || p === '(') kind = 'open';
        else if (p === '”' || p === ')') kind = 'close';
        pieces.push([p, LANG_PAD, kind]);
        continue;
      }
      let ph, rec;
      if (s.lang === LANG_ZH) {
        const [p, extra] = this.phonZh(s.text, trace, errors);
        ph = p; rec = { lang: 'ZH', text: s.text, phonemes: ph, ...extra };
      } else if (s.particle) {
        const w = s.words[0];
        ph = this.phonParticle(w, trace);
        rec = { lang: 'EN', text: w.text, phonemes: ph, particle: true };
      } else if (s.lang === LANG_MS) {
        const [p, words] = this.phonMs(s.words, trace, errors, warnings);
        ph = p; rec = { lang: 'MS', text: s.words.map((w) => w.text).join(' '), phonemes: ph, words };
      } else {
        const [p, words] = this.phonEn(s.words, trace, errors);
        ph = p; rec = { lang: 'EN', text: s.words.map((w) => w.text).join(' '), phonemes: ph, words };
      }
      const ids = [];
      for (const c of ph) {
        if (has(vocab, c)) ids.push(vocab[c]);
        else if (c === ' ') ids.push(SPACE_ID);
        else if (c === UNK) continue;
        else errors.push({ type: 'unmapped_symbol', symbol: c, span: rec.text, lang: rec.lang });
      }
      rec.ids = ids;
      spans.push(rec);
      pieces.push([ph, { EN: LANG_EN, MS: LANG_MS, ZH: LANG_ZH }[rec.lang], 'span']);
    }
    const allIds = [0], langIds = [0], buf = [];
    let prevKind = null;
    for (const [text, lg, kind] of pieces) {
      const needSpace = prevKind !== null && (kind === 'span' || kind === 'open') && prevKind !== 'open';
      if (needSpace) { buf.push(' '); allIds.push(SPACE_ID); langIds.push(0); }
      if (kind === 'span') {
        buf.push(text);
        for (const c of text) if (has(vocab, c)) { allIds.push(vocab[c]); langIds.push(lg); }
      } else {
        buf.push(text);
        if (has(vocab, text)) { allIds.push(vocab[text]); langIds.push(0); }
        else errors.push({ type: 'unmapped_symbol', symbol: text, span: text, lang: 'PUNCT' });
      }
      prevKind = kind;
    }
    allIds.push(0); langIds.push(0);
    if (allIds.length > 512) warnings.push({ type: 'too_long', n_ids: allIds.length });
    return { ids: allIds, lang_ids: langIds, phonemes: buf.join(''), spans };
  }

  phonParticle(w, trace) {
    if (w.label === 'PHRASE') { trace.push({ step: 'particle', text: 'can or not', phonemes: CAN_OR_NOT_PH }); return CAN_OR_NOT_PH; }
    const key = w.particle_key || this.particleOf(w.text);
    const ph = key === 'one' ? ONE_PARTICLE : PARTICLES[key];
    trace.push({ step: 'particle', text: w.text, key, phonemes: ph });
    return ph;
  }

  phonZh(text, trace, errors) {
    if (!this.zhEngine) { errors.push({ type: 'zh_frontend_exception', text, detail: 'ZH engine not loaded' }); return ['', { tones: [] }]; }
    let result, tokens;
    try { [result, tokens] = this.zhEngine.__call__ ? this.zhEngine.__call__(text) : this.zhEngine(text); }
    catch (e) { errors.push({ type: 'zh_frontend_exception', text, detail: String(e) }); return ['', { tones: [] }]; }
    const syl = [];
    if (tokens.map((tk) => tk.text).join('') !== text) errors.push({ type: 'zh_not_covered', text });
    for (const tk of tokens) {
      let ph = tk.phonemes;
      if (ph == null || ph.includes(UNK)) {
        errors.push({ type: 'zh_unk', text: tk.text, phonemes: ph });
        trace.push({ step: 'zh_word', text: tk.text, phonemes: ph, error: true });
        continue;
      }
      const tones = [...ph].filter((c) => '12345'.includes(c)).map(Number);
      const nhan = [...tk.text].length;
      const expect = nhan - ('R'.includes(ph) && tk.text.endsWith('儿') ? 1 : 0);
      if (!ph || tones.length !== expect) errors.push({ type: 'zh_syllable_mismatch', text: tk.text, phonemes: ph, tones });
      if (this.zhGe4 && tk.text.endsWith('个') && tones.length && tones[tones.length - 1] === 5) {
        ph = ph.endsWith('5') ? ph.slice(0, -1) + '4' : ph;
        tones[tones.length - 1] = 4;
        tk.phonemes = ph;
        trace.push({ step: 'zh_ge4', text: tk.text });
      }
      syl.push({ word: tk.text, phonemes: ph, tones });
      trace.push({ step: 'zh_word', text: tk.text, phonemes: ph, tones });
    }
    const out = tokens.map((tk) => (tk.phonemes || UNK) + (tk.whitespace || '')).join('').replace(/\0/g, '');
    return [out, { tones: syl.flatMap((w) => w.tones), zh_words: syl }];
  }

  phonEn(words, trace, errors) {
    if (!this.enEngine) { errors.push({ type: 'en_exception', text: words.map((w) => w.text).join(' '), detail: 'EN engine not loaded' }); return ['', []]; }
    const parts = [], plain = [], applied = {};
    for (const w of words) {
      const tx = w.text, lw = tx.toLowerCase().replace(/’/g, "'");
      let ph = null, why = null;
      if (w.label === 'ACR') { ph = [...lw].filter((c) => has(LETTERS, c)).map((c) => LETTERS[c]).join(' '); why = 'letters'; }
      else if (has(LOCAL_EN, lw)) { ph = LOCAL_EN[lw]; why = 'singlish-lex'; }
      else if (lw.endsWith('s') && has(LOCAL_EN, lw.slice(0, -1))) { ph = LOCAL_EN[lw.slice(0, -1)] + 'z'; why = 'singlish-lex(plural)'; }
      else if (this.accentLayer === 'all' && has(this.accentMap, lw) && !has(PARTICLES, lw)) { ph = this.accentMap[lw]; why = 'accent_B'; }
      if (ph !== null) { applied[tx] = [ph, why]; parts.push(`[${tx}](/${ph}/)`); }
      else {
        const us = !this.enKnown(lw) ? this.usVariant(lw) : null;
        if (us) { applied[tx] = [null, 'us-spelling:' + us]; parts.push(us); }
        else parts.push(tx);
      }
      plain.push(tx);
    }
    let ps, toks;
    try {
      const res = this.enEngine.phonemize ? this.enEngine.phonemize(parts.join(' ')) : this.enEngine(parts.join(' '));
      [ps, toks] = Array.isArray(res) ? res : [res.phonemes, res.tokens];
    }
    catch (e) { errors.push({ type: 'en_exception', text: plain.join(' '), detail: String(e) }); return ['', []]; }
    const wl = [];
    for (const tk of toks) {
      if (tk.phonemes == null || tk.phonemes.includes(UNK)) errors.push({ type: 'en_unk', text: tk.text });
      wl.push({ w: tk.text, ph: tk.phonemes });
    }
    trace.push({ step: 'en_span', text: plain.join(' '), phonemes: ps, overrides: Object.fromEntries(Object.entries(applied).map(([k, v]) => [k, v[1]])) });
    return [String(ps || '').trim(), wl];
  }

  phonMs(words, trace, errors, warnings) {
    const out = [], wl = [];
    words.forEach((w, idx) => {
      const tx = w.text;
      const lw = tx.toLowerCase().replace(/’/g, "'").replace(/^'+|'+$/g, '');
      let why = 'kecil-ms-g2p', ph;
      if (w.label === 'ACR') { ph = [...lw].filter((c) => has(LETTERS, c)).map((c) => LETTERS[c]).join(' '); why = 'letters'; }
      else if (this.accentLayer === 'all' && has(this.accentMap, lw) && !has(PARTICLES, lw)) { ph = this.accentMap[lw]; why = 'accent_B'; }
      else if (has(MS_WORD_OVERRIDES, lw)) { ph = MS_WORD_OVERRIDES[lw]; why = 'ms-override(keeps k)'; }
      else {
        try { ph = this.ms.word(stripAccents(tx).toLowerCase(), idx === 0); }
        catch (e) { errors.push({ type: 'ms_exception', text: tx, detail: String(e) }); ph = ''; }
        if (this.msFinalK === 'k') ph = ph.replace(/ʔ/g, 'k');
      }
      if (w.label === 'OOV') warnings.push({ type: 'oov_to_ms', text: tx });
      if (!ph) errors.push({ type: 'ms_empty', text: tx });
      out.push(ph);
      wl.push({ w: tx, ph, why: why + (w.label === 'OOV' ? '(oov)' : '') });
    });
    const ps = out.filter(Boolean).join(' ');
    trace.push({ step: 'ms_span', text: words.map((w) => w.text).join(' '), phonemes: ps });
    return [ps, wl];
  }
}

// Full inference path: g2p -> local_layer.localize -> token ids.
function idsFromText(text, { enEngine, zhEngine, tamil = false, rules, g2pOut } = {}) {
  const engine = new RojakG2P({ enEngine, zhEngine, tamil });
  const o = g2pOut || engine.g2p(text);
  const [ids, langIds] = localize(o.ids, o.lang_ids, rules);
  return { ids, langIds, g2p: o };
}
return {LANG_NAME, LANG_PAD, RojakG2P, UNK, idsFromText, zhDigits, zhInt, zhNumber, zhUnder10000};
});
__def('mod_frontend',function(){
// Rojak frontend factory (text -> Kokoro v1.1 token ids).
// Loads the ES lexicon lazily on first createFrontend() / loadTTS() call.
const {RojakG2P, idsFromText}=__K.mod_rojak();

function splitSentences(text) {
  return String(text || '').split(/(?<=[.!?…。！？])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
}

let enPromise, zhPromise; // Hokkien/Cantonese frontends not vendored in this build (rojak only)
async function getEn() {
  if (!enPromise) enPromise = Promise.resolve(__K.mod_en()).then((m) => m.createEnG2P());
  return enPromise;
}
async function getZh() {
  if (!zhPromise) zhPromise = Promise.resolve(__K.mod_zh()).then((m) => m.createZhFrontend());
  return zhPromise;
}

async function createFrontend({ tamil = false, hokkien = false, cantonese = false, enEngine, zhEngine, ...opts } = {}) {
  if (cantonese || hokkien) throw new Error('Hokkien/Cantonese frontend not included in this build (rojak only)');
  const [en, zh] = await Promise.all([
    enEngine || getEn(),
    zhEngine || getZh(),
  ]);
  return new RojakG2P({ ...opts, tamil, enEngine: en, zhEngine: zh });
}

function createFrontendSync({ tamil = false, hokkien = false, cantonese = false, enEngine, zhEngine, ...opts } = {}) {
  if (cantonese || hokkien) throw new Error('Hokkien/Cantonese frontend not included in this build (rojak only)');
  return new RojakG2P({ ...opts, tamil, enEngine, zhEngine });
}

return {RojakG2P, createFrontend, createFrontendSync, idsFromText, splitSentences};
});
__def('mod_index',function(){
// @suarify/kuih-tts — Malaysian rojak text-to-speech for browsers and Node:
//
//   import { speak } from '@suarify/kuih-tts';
//   const { wav } = await speak('Saya ambil awak dekat stesen.', { voice: 'yana', size: '9m' });
//
// Voices run locally from Suarify ONNX graphs (2M compact / 9M full-size):
// nothing is sent to a server. The HF repos are private — pass `hfToken`
// (or set HF_TOKEN in Node), or point `modelUrl` / `modelPath` at the file.
const {createSession, runGraph, eqTableFor}=__K.mod_engine();
const {createFrontend, createFrontendSync, splitSentences}=__K.mod_frontend();
const {encodeWav, concatFloat32}=__K.mod_wav();
const {VOICES, VOICE_ALIASES, DEFAULT_VOICE, DEFAULT_SIZE, resolveVoice, listVoices}=__K.mod_voices();


const SAMPLE_RATE = 24000;
const DEFAULT_MODEL = VOICES[DEFAULT_VOICE].sizes[DEFAULT_SIZE].repo;

class KuihTTS {
  constructor({ ort, session, provider, key, sizeKey, cfg, info, frontend }) {
    this.ort = ort;
    this.session = session;
    this.provider = provider;
    this.voice = key;
    this.size = sizeKey;
    this.cfg = cfg;
    this.info = info;
    this.frontend = frontend;
    this.sampleRate = SAMPLE_RATE;
  }

  static async load(options = {}) {
    const {
      voice = DEFAULT_VOICE, size = DEFAULT_SIZE, model, modelUrl, modelPath,
      hfToken, provider, wasmPaths, progressCallback, frontend, warmup = true,
    } = options;
    const { key, info, sizeKey, cfg } = resolveVoice(voice, size);
    const effCfg = model ? { ...cfg, repo: model, file: options.file || cfg.file } : cfg;
    const { ort, session, provider: used } = await createSession(effCfg, {
      modelUrl, modelPath, hfToken, provider, wasmPaths, progressCallback,
    });
    const rules = frontend || await createFrontend({ tamil: info.tamil, hokkien: !!info.hokkien, cantonese: !!info.cantonese });
    const inst = new KuihTTS({
      ort, session, provider: used, key, sizeKey, cfg: effCfg, info,
      frontend: rules,
    });
    if (warmup !== false) {
      try {
        await inst.synthChunk(inst.phonemize(info.cantonese ? '你今日食咗飯未呀？' : info.hokkien ? '汝食飽未？' : 'Selamat pagi.')[0]); // warm-up surfaces unsupported ops now
      } catch (e) {
        console.warn('KuihTTS: warm-up synthesis failed', e);
      }
    }
    return inst;
  }

  static from_pretrained(model, options = {}) {
    return this.load({ ...options, model });
  }

  // Token-id chunks (one array per sentence) ready for the graph.
  phonemize(text) {
    return this.frontend.ids(text);
  }

  async synthChunk(ids, { speed = 1, pitch = this.cfg.pitch, range = 1, eq = 'match', volume = 1 } = {}) {
    return runGraph(this.ort, this.session, ids, {
      speed, pitch, range, eq, volume,
      eqTable: this.cfg.eq ? eqTableFor(`${this.voice}-${this.size === 'fast' ? '1m' : this.size}`) : null,
    });
  }

  // Yields one Float32Array per sentence as soon as it is ready, with a
  // short pause between pieces. The consumer hears the first piece before
  // the rest is synthesised.
  async *stream(text, { speed = 1, pitch = this.cfg.pitch, range = 1, eq = 'match', volume = 1, pause = 0.12 } = {}) {
    const gap = new Float32Array(Math.round(pause * SAMPLE_RATE));
    let emitted = false;
    for (const ids of this.phonemize(text)) {
      if (!ids.length) continue;
      if (emitted) yield gap.slice();
      yield await this.synthChunk(ids, { speed, pitch, range, eq, volume });
      emitted = true;
    }
  }

  async speak(text, opts = {}) {
    const parts = [];
    let total = 0;
    for await (const y of this.stream(text, opts)) { parts.push(y); total += y.length; }
    return { audio: concatFloat32(parts), sampleRate: SAMPLE_RATE };
  }

  async release() {
    try { await this.session.release(); } catch { /* already released */ }
  }
}

const instances = new Map();

async function loadTTS(options = {}) {
  const {
    voice = DEFAULT_VOICE, size = DEFAULT_SIZE, model, modelUrl, modelPath,
    provider, wasmPaths, frontend,
  } = options;
  const key = JSON.stringify([voice, size, model || null, modelUrl || null, modelPath || null, provider || null, !!frontend]);
  let pending = instances.get(key);
  if (!pending) {
    pending = KuihTTS.load(options);
    instances.set(key, pending);
    pending.catch(() => instances.delete(key));
  }
  return pending;
}

// Describe the model a voice/size selection resolves to (repo, file, card).
function resolveModel(voice = DEFAULT_VOICE, { size = DEFAULT_SIZE, model, file } = {}) {
  const r = resolveVoice(voice, size);
  return {
    voice: r.key,
    size: r.sizeKey,
    repo: model || r.cfg.repo,
    file: file || r.cfg.file,
    card: r.cfg.card,
    standard: r.key === 'yeeling' && r.sizeKey === '9m'
      ? 'kuih-tts-9m-yeeling-0.2'
      : `kuih-tts-${r.sizeKey}-${r.key}-${r.sizeKey === '9m' ? '1.0' : '0.1'}`,
  };
}

function splitOptions(options) {
  const {
    voice, size, model, modelUrl, modelPath, hfToken, provider, wasmPaths,
    progressCallback, frontend, warmup,
    speed = 1, pitch, range = 1, eq = 'match', volume = 1, pause = 0.12,
  } = options;
  return {
    load: { voice, size, model, modelUrl, modelPath, hfToken, provider, wasmPaths, progressCallback, frontend, warmup },
    synth: { speed, pitch, range, eq, volume, pause },
  };
}

// One-shot synthesis. Returns float32 PCM plus a ready-to-use WAV ArrayBuffer.
async function speak(text, options = {}) {
  const { load, synth } = splitOptions(options);
  const tts = await loadTTS(load);
  const { audio, sampleRate } = await tts.speak(text, synth);
  return { audio, sampleRate, wav: encodeWav(audio, sampleRate) };
}

// Incremental synthesis: yields one Float32Array per sentence as soon as ready.
async function* stream(text, options = {}) {
  const { load, synth } = splitOptions(options);
  const tts = await loadTTS(load);
  yield* tts.stream(text, synth);
}

// Collect a stream into a single Float32Array.
async function speakPCM(text, options = {}) {
  const chunks = [];
  for await (const chunk of stream(text, options)) chunks.push(chunk);
  return { audio: concatFloat32(chunks), sampleRate: SAMPLE_RATE };
}

// Browser helper: save PCM or a WAV ArrayBuffer as a downloaded .wav file.
function downloadWav(wavOrAudio, options = {}) {
  if (typeof document === 'undefined') throw new Error('downloadWav() only works in a browser. In Node use writeFileSync(path, Buffer.from(wav)).');
  const { filename = 'kuih-tts.wav', sampleRate = SAMPLE_RATE } = options;
  const buffer = wavOrAudio instanceof ArrayBuffer ? wavOrAudio : encodeWav(wavOrAudio, sampleRate);
  const url = URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}
return {DEFAULT_MODEL, DEFAULT_SIZE, DEFAULT_VOICE, KuihTTS, SAMPLE_RATE, VOICES, VOICE_ALIASES, concatFloat32, createFrontend, createFrontendSync, downloadWav, encodeWav, listVoices, loadTTS, resolveModel, resolveVoice, speak, speakPCM, splitSentences, stream};
});

window.KuihJarvis={
  setEnLexicon:function(d){__K.data.enLexicon=d;},
  setZhData:function(d){__K.data.zhData=d;},
  setLexE:function(d){__K.data.lexE=d;},
  setBmWords:function(d){__K.data.bmWords=d;},
  encodeWav:function(samples,sampleRate){return __K.mod_wav().encodeWav(samples,sampleRate);},
  loadTTS:async function(opts){
    var idx=__K.mod_index();
    var url=URL.createObjectURL(new Blob([opts.modelBytes],{type:'application/octet-stream'}));
    try{
      return await idx.KuihTTS.load({voice:opts.voice,size:opts.size==='fast'?'1m':opts.size,modelUrl:url,wasmPaths:opts.wasmPaths});
    }finally{setTimeout(function(){URL.revokeObjectURL(url);},1000);}
  }
};
})();
