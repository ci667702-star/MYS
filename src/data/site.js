/**
 * ==================================================================
 *  site.js — 사이트 전체 문구 / 메뉴 설정
 * ==================================================================
 *  타이틀, 버튼 이름, 메뉴 이름 등 화면에 보이는 "UI 문구"는 전부 여기서 바꿉니다.
 *  JSX 코드 안에는 문구를 직접 적지 않습니다.
 *
 *  menu[].page 값은 아래 중 하나여야 합니다 (src/pages/index.js 에 등록된 페이지)
 *    'story' | 'bottles' | 'characters' | 'relationship' | 'endings'
 * ==================================================================
 */

export const site = {
  /** 브라우저 탭 제목 */
  documentTitle: 'Abyss Bottle — 심해에서 온 편지',

  /** 인트로(타이틀) 화면 */
  title: {
    eyebrow: 'A Visual Novel of the Deep', // 타이틀 위 작은 글씨
    main: 'Abyss Bottle', // 큰 제목
    sub: '심해에서 떠오른 유리병 편지', // 부제
    startLabel: '이야기 시작', // 시작 버튼
    continueHint: 'CLICK TO DIVE', // 시작 버튼 아래 안내
    background: 'title_sea', // backgrounds.js 의 id
    logo: null, // 로고 이미지를 쓰고 싶다면 경로 입력 (예: 'illustrations/logo.png')
  },

  /** 상단 / 타이틀 메뉴 */
  menu: [
    { page: 'story', label: 'STORY', desc: '이야기' },
    { page: 'bottles', label: 'BOTTLES', desc: '유리병 편지' },
    { page: 'characters', label: 'CHARACTERS', desc: '인물 소개' },
    { page: 'relationship', label: 'RELATION', desc: '관계' },
    { page: 'endings', label: 'ENDINGS', desc: '엔딩 목록' },
  ],

  /** 화면 곳곳의 버튼 / 안내 문구 */
  ui: {
    home: 'TITLE',
    back: '돌아가기',
    log: 'LOG',
    auto: 'AUTO',
    skip: 'SKIP',
    close: '닫기',
    logTitle: 'BACKLOG',
    logEmpty: '아직 지나온 대사가 없습니다.',
    narrator: '', // 나레이션일 때 이름표 (비워 두면 이름표 숨김)
    unknownSpeaker: '???',
    sound: 'SOUND',
    clickToContinue: '클릭하여 계속',
  },

  /** 유리병 페이지 */
  bottles: {
    title: 'Bottles on the Shore',
    sub: '파도에 떠밀려 온 유리병들. 하나를 골라 마개를 열어 보세요.',
    allLabel: '전체',
    fromLabel: 'FROM',
    background: 'shore',
  },

  /** 캐릭터 소개 페이지 */
  characters: {
    title: 'Characters',
    expressionLabel: 'EXPRESSION',
    background: 'deep_sea',
  },

  /** 관계성 페이지 */
  relationship: {
    background: 'twilight_sea',
  },

  /** 엔딩 페이지 */
  endings: {
    title: 'Endings',
    sub: '도달한 결말이 이곳에 기록됩니다.',
    locked: '??? — 아직 도달하지 못한 결말',
    replay: '다시 보기',
    toTitle: '타이틀로',
    toList: '엔딩 목록',
    restart: '처음부터 다시',
    background: 'abyss',
    resetLabel: '기록 초기화',
    resetConfirm: '엔딩 달성 기록을 모두 지울까요?',
  },

  /** 하단 크레딧 (타이틀 화면) */
  credits: '© Your Name · Characters & Story by Your Name',
};
