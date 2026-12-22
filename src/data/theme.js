/**
 * ==================================================================
 *  theme.js — 창 색 테마 / 글꼴
 * ==================================================================
 *  화면의 모든 창(테두리, 타이틀 바, 본문, 버튼, 선택 막대)은 아래 색으로 그려집니다.
 *  테마는 몇 개든 만들 수 있고, 이렇게 고릅니다.
 *
 *   ▸ 사이트 기본          defaultTheme 에 테마 id
 *   ▸ 장면마다             story.js 장면/대사에 theme: 'night'
 *   ▸ 엔딩마다             endings.js 엔딩에 theme: 'night'
 *   ▸ 편지·엔딩 카드        paperTheme 에 테마 id
 *
 *  일부 색만 바꾸고 싶으면 theme: { bar: '#7a1030' } 처럼 객체로 적으면
 *  기본 테마 위에 그 색만 덮어씁니다.
 *
 *  색 (CSS 색상)
 *  ------------------------------------------------------------------
 *  desk        창과 창 사이 바탕
 *  deskDot     바탕 점무늬 색 (desk 와 같은 색이면 무늬 없음)
 *  edge        창의 가장 바깥 1px 선
 *  hi          테두리 입체감의 밝은 쪽 (왼쪽 위)
 *  face        테두리 / 버튼 / 메뉴 바 면 색
 *  lo          테두리 입체감의 어두운 쪽 (오른쪽 아래)
 *  bar         타이틀 바
 *  barText     타이틀 바 글자
 *  body        창 안쪽
 *  text        창 안쪽 글자
 *  dim         흐린 글자 (설명, 꺼진 항목)
 *  select      선택 막대 (고른 선택지, 메뉴)
 *  selectText  선택 막대 위 글자
 *  buttonText  버튼 글자
 *  font        글꼴 (CSS font-family). 바꾸려면 index.html 이나 global.css 에 글꼴을 먼저 등록
 *  displayFont 큰 글씨(제목, 장소 이름, 엔딩 제목) 글꼴
 * ==================================================================
 */

export const themes = {
  // 기본: 회색 입체 테두리 + 남색 타이틀 바 + 검은 대사 창
  classic: {
    desk: '#3b4a96',
    deskDot: '#33418a',
    edge: '#000000',
    hi: '#ffffff',
    face: '#c6c3b8',
    lo: '#6d6a60',
    bar: '#1c2b8f',
    barText: '#ffffff',
    body: '#000000',
    text: '#f4f4f4',
    dim: '#8f8f9c',
    select: '#f4f4f4',
    selectText: '#000000',
    buttonText: '#000000',
    font: "'Galmuri11', 'Galmuri14', monospace",
    displayFont: "'Galmuri14', 'Galmuri11', monospace",
  },

  // 어두운 장면용 예시
  night: {
    desk: '#2a0f1c',
    deskDot: '#341424',
    face: '#8c8494',
    hi: '#d9d2e0',
    lo: '#3c3642',
    bar: '#6e1430',
    body: '#07040a',
    dim: '#8a7680',
    select: '#e8c9d2',
  },

  // 편지 / 엔딩 카드용 종이 색 예시
  paper: {
    face: '#d8c39a',
    hi: '#fff6e0',
    lo: '#8a6c43',
    bar: '#6b3f1d',
    body: '#f5ecd6',
    text: '#2b1d10',
    dim: '#8a7558',
    select: '#6b3f1d',
    selectText: '#fff6e0',
    buttonText: '#2b1d10',
  },
};

/** 사이트 기본 테마 id */
export const defaultTheme = 'classic';

/** 편지 창, 엔딩 카드에 쓸 테마 id (기본 테마와 같게 하려면 null) */
export const paperTheme = 'paper';
