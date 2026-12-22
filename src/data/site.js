/**
 * ==================================================================
 *  site.js — 화면 문구 / 메뉴 / 화면 배치
 * ==================================================================
 *  화면에 보이는 UI 문구(버튼, 창 이름, 안내)는 전부 여기 있습니다.
 *  JSX 코드 안에는 문구를 직접 적지 않습니다.
 *
 *  menu 에서 줄을 지우면 그 화면이 메뉴에서 사라집니다 (예: 편지 화면이 필요 없을 때).
 *  menu[].page 는 아래 중 하나 (src/pages/index.js 에 등록된 화면)
 *    'story' | 'bottles' | 'characters' | 'relationship' | 'endings'
 * ==================================================================
 */

export const site = {
  /** 브라우저 탭 제목 */
  documentTitle: '제목 없음',

  /** 타이틀 화면 */
  title: {
    main: '제목 없음', // 큰 제목 (메뉴 바 왼쪽에도 표시)
    sub: '', // 제목 아래 한 줄. 비우면 숨김
    menuTitle: '메뉴', // 메뉴 창 이름
    startLabel: '처음부터', // 첫 번째 메뉴 (스토리 시작)
    background: 'sea', // backgrounds.js 의 id
    logo: '', // 제목 대신 로고 그림을 쓰려면 경로 (예: 'illustrations/logo.png')
  },

  /**
   * 메뉴 바 / 타이틀 메뉴
   *  page  이동할 화면
   *  label 메뉴에 보이는 이름
   *  key   단축키 글자. 메뉴에 (S) 처럼 표시되고 Alt + 글자로 이동. 비우면 단축키 없음
   */
  menu: [
    { page: 'story', label: '이야기', key: 'S' },
    { page: 'bottles', label: '편지', key: 'B' },
    { page: 'characters', label: '인물', key: 'C' },
    { page: 'relationship', label: '관계', key: 'R' },
    { page: 'endings', label: '엔딩', key: 'E' },
  ],

  /** 스토리 화면 */
  story: {
    statusTitle: '상태',
    commandTitle: '명령',
    choiceTitle: '선택', // 선택지가 나올 때 이름표 자리
    narratorTitle: '', // 나레이션일 때 얼굴 창 이름 (비우면 이름 칸 숨김)
    /**
     * 상태 창에 보여 줄 변수 (story.js 의 initialVariables 이름)
     *  type 'gauge' 칸 채우기 (max 필요) / 'number' 숫자 / 'text' 글자 그대로
     *  hidden: true 면 숨김 (플레이어에게 비밀로 할 변수)
     *  비워 두면 ( status: [] ) 장소만 보입니다.
     */
    status: [{ label: '점수', var: 'score', type: 'gauge', max: 5 }],
  },

  /**
   * 화면 배치. 숫자는 px (게임 창은 1280×800)
   *  side       스토리 화면 옆 칸 위치: 'left' | 'right' | 'none'(옆 칸 없이 장면 창을 넓게)
   *  sideWidth  옆 칸 너비
   *  sidePanels 옆 칸에 넣을 창과 순서: 'status' 상태, 'commands' 명령, 'portrait' 얼굴
   *  textHeight 대사 창 높이
   *  namePlate  이름 표시 방식
   *             'inline'   대사 첫 줄에 【이름】
   *             'bar'      대사 창 타이틀 바에 이름
   *             'none'     대사 창에는 이름을 안 씀 (얼굴 창 이름만)
   */
  layout: {
    side: 'left',
    sideWidth: 248,
    sidePanels: ['status', 'commands', 'portrait'],
    textHeight: 212,
    namePlate: 'inline',
  },

  /** 화면 곳곳의 버튼 / 안내 문구 */
  ui: {
    home: '타이틀로',
    log: '기록',
    auto: '자동',
    skip: '빨리감기',
    close: '닫기',
    logTitle: '대사 기록',
    logEmpty: '지나온 대사가 여기 쌓입니다.',
    narrator: '', // 대사 창에서 나레이션의 이름 (비우면 이름 없이)
    unknownSpeaker: '???',
    sound: '소리 켬',
    soundOff: '소리 끔',
    clickToContinue: '클릭해서 계속',
  },

  /** 편지 화면 */
  bottles: {
    title: '편지',
    filterTitle: '보낸 사람',
    allLabel: '전체',
    hint: '병을 누르면 편지가 열립니다.',
    countLabel: '{n}통', // {n} 자리에 개수
    empty: '아직 편지가 없습니다.',
    background: 'sea',
  },

  /** 인물 화면 */
  characters: {
    title: '인물',
    profileTitle: '소개',
    expressionLabel: '표정',
    traitsLabel: '특징',
    relationLabel: '관계',
    background: 'sea',
  },

  /** 관계 화면 */
  relationship: {
    title: '관계',
    episodesTitle: '일화',
    thoughtTitle: '{from}의 시선', // {from} {to} 자리에 캐릭터 이름
    background: 'sea',
  },

  /** 엔딩 화면 / 엔딩 목록 */
  endings: {
    title: '엔딩',
    sub: '', // 목록 위 한 줄 설명. 비우면 숨김
    locked: '???',
    lockedHint: '아직 보지 못한 엔딩입니다.',
    replay: '다시 보기',
    toTitle: '타이틀로',
    toList: '엔딩 목록',
    restart: '처음부터',
    background: 'sea',
    resetLabel: '기록 지우기',
    resetConfirm: '본 엔딩 기록을 모두 지울까요?',
  },

  /** 타이틀 화면 아래 한 줄. 비우면 숨김 */
  credits: '',
};
