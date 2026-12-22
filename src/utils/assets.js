/*
 * 그림·소리 파일 찾기
 * ------------------------------------------------------------------
 * data 파일에는 그림과 소리 파일의 위치를 글자로만 적습니다.
 *   예) 'characters/char1/default.png'  →  src/assets/characters/char1/default.png 파일
 *
 * src/assets 폴더 안의 파일을 미리 전부 찾아 두었다가, 적어 둔 위치를 보고 맞는 파일을 연결합니다.
 * 그래서 파일을 assets 폴더에 넣고 위치만 적으면 바로 쓸 수 있습니다.
 *
 * 이렇게 적을 수 있습니다
 *  - 'characters/char1/smile.png'      : src/assets 뒤부터 적기 (권장)
 *  - 'src/assets/characters/...'      : 앞부분까지 적어도 알아서 처리합니다
 *  - '/images/foo.png'                : public 폴더 안의 파일
 *  - 'https://...'                    : 인터넷 주소 그대로
 */

const modules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,gif,webp,avif,svg,mp3,ogg,wav,m4a}',
  { eager: true, query: '?url', import: 'default' },
);

/** @type {Record<string, string>} 적어 둔 위치 → 실제로 쓰는 파일 주소 */
const assetTable = {};
for (const [key, url] of Object.entries(modules)) {
  assetTable[key.replace('../assets/', '')] = url;
}

const warned = new Set();

/**
 * data 파일에 적은 파일 위치를 실제로 쓸 수 있는 주소로 바꿉니다.
 * 파일이 없으면 null(없음)을 돌려주고, 그러면 화면은 대신할 모양을 보여 줍니다.
 *
 * @param {string | null | undefined} path data 파일에 적은 파일 위치
 * @returns {string | null} 쓸 수 있는 주소. 파일이 없으면 null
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
 * 곧 쓸 그림들을 미리 불러와서, 장면이 바뀔 때 그림이 늦게 뜨며 깜빡이는 것을 줄입니다.
 *
 * @param {Array<string | null | undefined>} paths 미리 불러올 그림 위치들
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
