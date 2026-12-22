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
    menuTitle: '메뉴', // 타이틀 메뉴 창
    continueHint: '▲▼ 로 고르고 Enter — PRESS ENTER', // 화면 가운데 깜빡이는 안내
    background: 'title_sea', // backgrounds.js 의 id
    logo: null, // 로고 이미지를 쓰고 싶다면 경로 입력 (예: 'illustrations/logo.png')
  },

  /**
   * 메뉴 바 / 타이틀 메뉴
   *  page  : 이동할 페이지
   *  desc  : 메뉴에 보이는 이름
   *  label : 영문 이름 (마우스를 올리면 보임)
   *  key   : 단축키 글자 — 메뉴에 (S) 처럼 표시되고 Alt + 글자로 이동
   */
  menu: [
    { page: 'story', label: 'STORY', desc: '이야기', key: 'S' },
    { page: 'bottles', label: 'BOTTLES', desc: '유리병 편지', key: 'B' },
    { page: 'characters', label: 'CHARACTERS', desc: '인물 소개', key: 'C' },
    { page: 'relationship', label: 'RELATION', desc: '관계', key: 'R' },
    { page: 'endings', label: 'ENDINGS', desc: '엔딩 목록', key: 'E' },
  ],

  /** 스토리 화면 (왼쪽 상태 창 / 명령 메뉴) */
  story: {
    statusTitle: '상태', // 상태 창 타이틀 바
    placeLabel: '장소',
    /**
     * 상태 창에 보여 줄 변수 (story.js 의 initialVariables 이름)
     *  type 'gauge' : 칸 채우기 막대 (max 필요) / 'number' : 숫자 그대로
     *  hidden: true  이면 숨김 (플레이어에게 비밀로 하고 싶을 때)
     */
    status: [
      { label: '호감', var: 'affection', type: 'gauge', max: 5 },
      { label: '두려움', var: 'fear', type: 'gauge', max: 5 },
    ],
    commandTitle: '명령',
    choiceTitle: '선택', // 선택지가 나올 때 이름표 자리에 표시
    narratorTitle: '—', // 나레이션일 때 초상화 창 타이틀
  },

  /** 화면 곳곳의 버튼 / 안내 문구 */
  ui: {
    home: '타이틀로',
    back: '돌아가기',
    log: '기록',
    auto: '자동',
    skip: '빨리감기',
    close: '닫기',
    logTitle: '대사 기록',
    logEmpty: '아직 지나온 대사가 없습니다.',
    narrator: '', // 나레이션일 때 이름표 (비워 두면 이름표 숨김)
    unknownSpeaker: '???',
    sound: '소리 켬',
    soundOff: '소리 끔',
    clickToContinue: '클릭하여 계속',
  },

  /** 유리병 페이지 */
  bottles: {
    title: '해변 — 떠밀려 온 유리병',
    sub: '병을 클릭하면 마개가 열립니다.',
    filterTitle: '보낸 이',
    infoTitle: '안내',
    countLabel: '개의 병',
    allLabel: '전체',
    fromLabel: 'FROM',
    background: 'shore',
  },

  /** 캐릭터 소개 페이지 */
  characters: {
    title: '인물',
    profileTitle: '프로필',
    expressionLabel: '표정',
    traitsLabel: '특징',
    relationLabel: '관계',
    background: 'deep_sea',
  },

  /** 관계성 페이지 */
  relationship: {
    background: 'twilight_sea',
    aboutTitle: '두 사람',
    episodesTitle: '일화',
    thoughtTitle: '{from} → {to}', // {from} {to} 자리에 캐릭터 이름이 들어감
  },

  /** 엔딩 페이지 */
  endings: {
    title: '엔딩 목록',
    sub: '도달한 결말이 이곳에 기록됩니다.',
    previewTitle: '결말',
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
