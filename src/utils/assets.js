/**
 * 에셋 경로 해석기
 * ------------------------------------------------------------------
 * 데이터 파일에서는 이미지/사운드 경로를 "문자열"로만 적습니다.
 *   예) 'characters/mermaid/default.png'  →  src/assets/characters/mermaid/default.png
 *
 * Vite의 import.meta.glob 으로 src/assets 안의 모든 파일을 미리 등록해 두고,
 * 문자열 경로를 실제 빌드 URL로 바꿔 줍니다. 그래서 data 파일에서 import 문을
 * 쓰지 않아도 되고, 파일을 assets 폴더에 넣기만 하면 바로 사용할 수 있습니다.
 *
 * 지원하는 경로 형식
 *  - 'characters/girl/smile.png'      : src/assets 기준 상대 경로 (권장)
 *  - 'src/assets/characters/...'      : 앞부분은 자동으로 잘라냅니다
 *  - '/images/foo.png'                : public 폴더의 파일
 *  - 'https://...' / 'data:...'       : 외부 URL 그대로 사용
 */

const modules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,gif,webp,avif,svg,mp3,ogg,wav,m4a}',
  { eager: true, query: '?url', import: 'default' },
);

/** @type {Record<string, string>} 'characters/girl/smile.png' → 실제 URL */
const assetTable = {};
for (const [key, url] of Object.entries(modules)) {
  assetTable[key.replace('../assets/', '')] = url;
}

const warned = new Set();

/**
 * 데이터 파일에 적힌 경로 문자열을 실제로 쓸 수 있는 URL로 바꿉니다.
 * 파일이 없으면 null을 돌려주므로, 호출하는 쪽에서 대체 화면을 보여 주면 됩니다.
 *
 * @param {string | null | undefined} path 데이터 파일에 적은 경로
 * @returns {string | null} 사용할 수 있는 URL, 없으면 null
 */
export function resolveAsset(path) {
  if (!path || typeof path !== 'string') return null;

  if (/^(https?:|data:|blob:)/.test(path)) return path;
  if (path.startsWith('/')) return import.meta.env.BASE_URL + path.slice(1);

  const clean = path.replace(/^\.?\/?/, '').replace(/^src\/assets\//, '').replace(/^assets\//, '');
  const url = assetTable[clean];

  if (!url && import.meta.env.DEV && !warned.has(clean)) {
    warned.add(clean);
    console.warn(`[asset] '${path}' 파일을 src/assets 에서 찾지 못했습니다. 대체 이미지로 표시합니다.`);
  }
  return url ?? null;
}

/**
 * 여러 이미지를 미리 불러와 장면 전환 시 깜빡임을 줄입니다.
 *
 * @param {Array<string | null | undefined>} paths 데이터 파일 경로 목록
 */
export function preloadImages(paths) {
  paths.forEach((p) => {
    const url = resolveAsset(p);
    if (url && !/\.(mp3|ogg|wav|m4a)$/i.test(url)) {
      const img = new Image();
      img.src = url;
    }
  });
}
