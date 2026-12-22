/**
 * ==================================================================
 *  backgrounds.js — 배경 등록
 * ==================================================================
 *  ▸ 객체의 key 가 배경 id 입니다. story.js / endings.js / site.js 에서
 *    background: 'deep_sea' 처럼 id 로 부릅니다.
 *  ▸ 이미지가 없어도 gradient(그라데이션)와 바다 효과만으로 배경이 그려집니다.
 *    이미지를 넣으면 이미지 위에 효과가 겹쳐집니다.
 *
 *  필드 설명
 *  ------------------------------------------------------------------
 *  label     배경 이름 (메모용, 화면에는 표시되지 않음)
 *  image     배경 이미지 경로 (src/assets 기준). 없으면 null
 *  gradient  이미지가 없거나 로딩 중일 때 보일 CSS 그라데이션
 *  overlay   이미지 위에 덮을 색 (가독성용). 예: 'rgba(4,16,31,.35)'
 *  bgm       (선택) 이 배경이 나올 때 재생할 배경음 경로 (예: 'sounds/sea.mp3')
 *  effects   바다 연출 켜기/끄기
 *    waves     화면 아래 파도 (true / false)
 *    rays      위에서 내려오는 빛줄기
 *    caustics  일렁이는 물빛 무늬
 *    bubbles   떠오르는 물방울 개수 (0 이면 끔)
 *    dust      떠다니는 빛 먼지 개수 (0 이면 끔)
 *    tone      전체 색감: 'surface'(밝은 수면) | 'deep'(심해) | 'abyss'(아주 어두움) | 'dusk'(노을)
 * ==================================================================
 */

export const backgrounds = {
  title_sea: {
    label: '타이틀 - 달빛 바다',
    image: null,
    gradient:
      'radial-gradient(120% 70% at 50% 0%, #2b6f9e 0%, #123d6b 35%, #071d3a 70%, #030b18 100%)',
    effects: { waves: true, rays: true, caustics: true, bubbles: 28, dust: 40, tone: 'surface' },
  },

  shore: {
    label: '해변 - 유리병이 떠밀려 오는 곳',
    image: null,
    gradient:
      'linear-gradient(180deg, #1b4f7d 0%, #2a7c9c 38%, #3fa7b0 55%, #0e3a5c 56%, #072540 100%)',
    effects: { waves: true, rays: false, caustics: false, bubbles: 0, dust: 30, tone: 'surface' },
  },

  sea_surface: {
    label: '수면 아래 얕은 바다',
    image: null,
    gradient: 'linear-gradient(180deg, #3ab0c4 0%, #1a6e99 35%, #0d3d6b 75%, #061f3d 100%)',
    effects: { waves: false, rays: true, caustics: true, bubbles: 40, dust: 40, tone: 'surface' },
  },

  twilight_sea: {
    label: '노을 진 바다',
    image: null,
    gradient: 'linear-gradient(180deg, #2c2d63 0%, #5a4c86 28%, #c08a9a 47%, #1f4f7a 52%, #0a2547 100%)',
    effects: { waves: true, rays: false, caustics: false, bubbles: 0, dust: 35, tone: 'dusk' },
  },

  deep_sea: {
    label: '심해',
    image: null,
    gradient: 'radial-gradient(90% 60% at 50% 10%, #12446b 0%, #0a2647 40%, #04122a 75%, #02060f 100%)',
    effects: { waves: false, rays: true, caustics: false, bubbles: 24, dust: 70, tone: 'deep' },
  },

  abyss: {
    label: '심연',
    image: null,
    gradient: 'radial-gradient(70% 50% at 50% 60%, #0b2a3a 0%, #041420 45%, #010409 100%)',
    effects: { waves: false, rays: false, caustics: false, bubbles: 12, dust: 60, tone: 'abyss' },
  },

  ending_01: {
    label: 'END 01 배경 - 밝은 수면',
    image: null,
    gradient: 'radial-gradient(120% 80% at 50% 0%, #bff3ef 0%, #5cc4d4 30%, #1d7aa8 65%, #0b3767 100%)',
    effects: { waves: true, rays: true, caustics: true, bubbles: 30, dust: 50, tone: 'surface' },
  },

  ending_02: {
    label: 'END 02 배경 - 붉은 심연',
    image: null,
    gradient: 'radial-gradient(70% 55% at 50% 45%, #3a0f2a 0%, #160718 45%, #030105 100%)',
    effects: { waves: false, rays: false, caustics: false, bubbles: 14, dust: 40, tone: 'abyss' },
  },
};

/** 존재하지 않는 배경 id 를 썼을 때 대신 쓰는 배경 */
export const fallbackBackground = 'sea_surface';
