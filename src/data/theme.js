/*
 * ==================================================================
 *  theme.js — 창 색과 글꼴
 * ==================================================================
 *  화면의 모든 창(테두리, 맨 위 띠, 안쪽, 버튼, 고른 줄)이 여기 적힌 색으로 칠해집니다.
 *  색 묶음 하나를 "테마"라고 부릅니다. 테마는 몇 개든 만들 수 있습니다.
 *
 *  색 적는 법
 *   - '#' 뒤에 여섯 글자로 적습니다.  예) '#ff0000' 빨강, '#000000' 검정, '#ffffff' 흰색
 *   - 인터넷에서 "색상 코드 선택기"를 검색하면 원하는 색의 코드를 쉽게 찾을 수 있습니다.
 *
 *  테마를 쓰는 곳
 *   - 사이트 전체       : 아래 defaultTheme 에 테마 이름
 *   - 어떤 장면부터     : story.js 의 장면에 theme: 'night'
 *   - 어떤 대사부터     : story.js 의 대사에 theme: 'night'
 *   - 엔딩             : endings.js 의 엔딩에 theme: 'night'
 *   - 편지 창·엔딩 카드 : 아래 paperTheme 에 테마 이름
 *
 *  새 테마를 만들 때는 바꾸고 싶은 색만 적으면 됩니다.
 *  적지 않은 색은 기본 테마(classic)의 색을 그대로 씁니다. (아래 night, paper 가 그 예입니다)
 * ==================================================================
 *
 *  각 색이 칠해지는 곳
 *
 *   ┌──────────────────┐ ← edge       창 가장 바깥 테두리 선
 *   │▓ 창 이름 띠      │ ← bar        띠 색  /  barText 띠 위 글자 색
 *   │┌────────────────┐│ ← hi, face, lo  테두리의 밝은 쪽 / 테두리 면 / 어두운 쪽
 *   ││ 창 안쪽         ││ ← body       안쪽 바탕  /  text 글자  /  dim 흐린 글자
 *   │└────────────────┘│
 *   └──────────────────┘
 *    창과 창 사이 바탕  ← desk, deskDot (바둑판무늬 두 색. 같은 색이면 무늬 없음)
 *
 *   select / selectText : 선택지나 메뉴에서 지금 고른 줄의 막대 색 / 그 위 글자 색
 *   buttonText          : 버튼 글자 색 (버튼 면은 face 색)
 *   font                : 글꼴
 *   displayFont         : 제목·장소 이름처럼 큰 글씨의 글꼴
 *                         (다른 글꼴을 쓰는 법은 README 9장에 있습니다)
 * ==================================================================
 */

export const themes = {
  // 기본 테마: 회색 테두리 + 남색 띠 + 검은 대사 창
  // (다른 테마에 적지 않은 색은 모두 여기 색을 씁니다. 그러니 이 테마는 색을 빠짐없이 적어 두세요)
  classic: {
    desk: '#ebe6ef',
    deskDot: '#ddd4e4',
    edge: '#4b4159',
    hi: '#faf7fc',
    face: '#cfc5dc',
    lo: '#9488a6',
    bar: '#a590af',
    barText: '#2f2839',
    body: '#f4f0f7',
    text: '#2f2839',
    dim: '#73678a',
    select: '#77618e',
    selectText: '#ffffff',
    buttonText: '#2f2839',
    font: "'Galmuri11', 'Galmuri14', monospace",
    displayFont: "'Galmuri14', 'Galmuri11', monospace",
  },

  // 어두운 장면용 예시 (바꾼 색만 적었습니다)
  night: {
    desk: '#1f1b2e',
    deskDot: '#252037',
    face: '#8e84a3',
    hi: '#c4bcd4',
    lo: '#4f4766',
    bar: '#5b4d78',
    body: '#25203a',
    dim: '#a69cbd',
    select: '#a9dbe6',
    edge: '#120f1c',
    barText: '#f1ecf7',
    text: '#ebe6f3',
    selectText: '#25203a',
    buttonText: '#1a1626',
  },

  // 편지·엔딩 카드용 종이 색 예시
  paper: {
    face: '#e8dcea',
    hi: '#fffbfd',
    lo: '#a892ae',
    bar: '#c79bba',
    body: '#fdf9fb',
    text: '#3b2f42',
    dim: '#7f6c87',
    select: '#8f5f82',
    selectText: '#ffffff',
    buttonText: '#3b2f42',
    barText: '#3b2f42',
  },
};

// 사이트 전체에 쓸 테마 이름
export const defaultTheme = 'classic';

// 편지 창과 엔딩 카드에 쓸 테마 이름 (사이트 전체와 같은 색으로 하려면 null)
export const paperTheme = 'paper';
