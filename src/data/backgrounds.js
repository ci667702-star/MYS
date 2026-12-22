/**
 * ==================================================================
 *  backgrounds.js — 배경
 * ==================================================================
 *  객체의 key 가 배경 id 입니다. 장면·엔딩·화면에서 background: 'sea' 처럼 부릅니다.
 *  이미지를 아직 안 넣었으면 color 단색이 깔리고, 개발 중(npm run dev)에만
 *  구석에 "어떤 파일이 필요한지" 안내가 보입니다. 배포본에는 안 보입니다.
 *
 *  필드 (전부 선택)
 *  ------------------------------------------------------------------
 *  label     장소 이름. 장면에 title 이 없으면 장면 창 타이틀 바에 표시
 *  image     배경 이미지 경로 (예: 'backgrounds/sea.jpg')
 *  color     이미지가 없을 때 / 로딩 중에 깔리는 색 (CSS 색상이나 그라데이션)
 *  fit       'cover'(창을 꽉 채움, 기본) | 'contain'(이미지 전체가 보이게)
 *  bgm       이 배경이 나올 때 재생할 배경음
 *  effects   바다 연출. 원하는 것만 켜세요 (기본은 전부 꺼짐)
 *    waves     아래쪽 파도
 *    rays      위에서 비치는 빛줄기
 *    caustics  일렁이는 물빛
 *    bubbles   떠오르는 물방울 개수
 *    dust      떠다니는 빛 알갱이 개수
 *    tone      입자 색감: 'surface' | 'deep' | 'abyss' | 'dusk'
 * ==================================================================
 */

export const backgrounds = {
  sea: {
    label: '바다',
    image: '', // 예) 'backgrounds/sea.jpg'
    color: '#1d4f7a',
    effects: {},
  },

  deep: {
    label: '심해',
    image: '',
    color: '#0b1d3a',
    effects: {},
  },

  // 연출 예시: 이미지 없이도 물속 느낌을 내고 싶을 때
  underwater_fx: {
    label: '물속',
    image: '',
    color: 'linear-gradient(#2a7aa0, #0c2c52)',
    effects: { rays: true, bubbles: 24, dust: 30, tone: 'surface' },
  },
};

/** 없는 배경 id 를 썼을 때 대신 쓰는 배경 */
export const fallbackBackground = 'sea';
