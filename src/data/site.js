/*
 * ==================================================================
 *  site.js — 화면에 보이는 글자, 메뉴, 창 배치
 * ==================================================================
 *  버튼 이름, 창 이름, 안내 문구처럼 화면에 보이는 글자는 전부 여기서 바꿉니다.
 *
 *  고치는 법
 *   - 따옴표 ' ' 안의 글자만 바꾸세요.  예) home: '타이틀로'  →  home: '처음 화면'
 *   - 왼쪽 이름(home:)과 줄 끝의 쉼표(,)는 지우면 안 됩니다.
 *   - 비워 두고 싶으면 따옴표만 남기세요.  예) sub: ''
 * ==================================================================
 */

export const site = {
  // 브라우저 탭에 보이는 제목
  documentTitle: '제목 없음',

  // 타이틀(첫) 화면
  // 모든 화면 뒤에 깔 장면 그림 (backgrounds.js 의 이름). 창이 반투명이라 비쳐 보입니다. 비우면 바둑판 무늬 바탕
  pageBackground: 'sea',

  title: {
    main: '제목 없음', // 큰 제목. 화면 맨 위 메뉴 줄 왼쪽에도 나옵니다
    sub: '', // 제목 아래 작은 한 줄. 비우면 안 나옵니다
    menuTitle: '메뉴', // 메뉴 창의 이름
    startLabel: '처음부터', // 메뉴 첫 줄 (누르면 이야기가 처음부터 시작)
    background: 'sea', // 타이틀 화면 배경. backgrounds.js 에 있는 배경 이름을 적습니다
    logo: '', // 글자 제목 대신 로고 그림을 쓰려면 그림 경로 (예: 'illustrations/logo.png')
  },

  // 메뉴 (화면 맨 위 줄과 타이틀 화면 메뉴에 나옵니다)
  //  page  : 어느 화면으로 갈지. 아래 다섯 가지 중 하나만 쓸 수 있습니다. 바꾸지 마세요
  //          'story' 이야기 / 'bottles' 편지 / 'characters' 인물 / 'relationship' 관계 / 'endings' 엔딩 목록
  //  label : 메뉴에 보이는 이름. 마음대로 바꿔도 됩니다
  //  key   : 단축키 글자. 키보드에서 Alt 를 누른 채 이 글자를 누르면 그 화면으로 갑니다. 필요 없으면 ''
  //
  //  필요 없는 화면은 그 줄을 통째로 지우면 메뉴에서 사라집니다.
  //  줄 순서를 바꾸면 메뉴 순서도 바뀝니다.
  menu: [
    { page: 'story', label: '이야기', key: 'S' },
    { page: 'bottles', label: '편지', key: 'B' },
    { page: 'characters', label: '인물', key: 'C' },
    { page: 'relationship', label: '관계', key: 'R' },
    { page: 'endings', label: '엔딩', key: 'E' },
  ],

  // 이야기 화면
  story: {
    statusTitle: '상태', // 왼쪽 위 상태 창의 이름
    commandTitle: '명령', // 버튼(기록·자동·빨리감기)이 모인 창의 이름
    choiceTitle: '선택', // 선택지가 나올 때 이름 자리에 보이는 글자
    narratorTitle: '', // 나레이션일 때 얼굴 창에 보이는 이름. 비우면 이름 칸이 안 나옵니다

    // 상태 창에 보여 줄 숫자들 (story.js 의 initialVariables 에 만든 이름을 씁니다)
    //  label  : 화면에 보이는 이름
    //  var    : story.js 에서 만든 이름 (똑같이 적어야 합니다)
    //  type   : 'gauge' 칸 채우기 ■■□□□ (max 에 칸 수) / 'number' 숫자 그대로 / 'text' 글자 그대로
    //  hidden : true 로 적으면 화면에 안 보입니다 (플레이어에게 비밀로 할 때)
    //  아무것도 보이기 싫으면 status: [] 로 비우세요. 장소 이름만 나옵니다.
    status: [{ label: '점수', var: 'score', type: 'gauge', max: 5 }],
  },

  // 이야기 화면의 창 배치 (숫자 단위는 화면 점 하나. 게임 화면 전체는 가로 1280, 세로 800)
  layout: {
    side: 'none', // 옆 칸 위치: 'left' 왼쪽 / 'right' 오른쪽 / 'none' 옆 칸 없이 그림을 크게
    sideWidth: 248, // 옆 칸 너비
    sidePanels: ['status', 'commands', 'portrait'], // 옆 칸에 넣을 창과 순서. 빼면 그 창이 사라집니다
    //                                                'status' 상태 / 'commands' 버튼 / 'portrait' 얼굴
    text: 'float', // 대사 창 위치: 'float' 장면 그림 위에 띄움 / 'below' 장면 아래에 따로
    textHeight: 210, // 대사 창 높이
    textStyle: 'clear', // 대사 창 모양: 'window' 이름 띠가 있는 창 / 'clear' 띠 없이 화면 아래를 꽉 채운 반투명 창
    namePlate: 'above', // 말하는 사람 이름을 어디에 쓸지
    //                      'above' 대사 위 줄에 캐릭터 색으로 / 'inline' 대사 첫 줄에 【이름】 / 'bar' 대사 창 맨 위 띠에 / 'none' 안 씀
    statusFloat: true, // 옆 칸이 없을 때 상태 상자를 장면 왼쪽 위에 띄울지 (true / false)
  },

  // 여러 화면에 나오는 버튼과 안내 문구
  ui: {
    home: '타이틀로',
    log: '기록', // 지난 대사 다시 보기 버튼
    auto: '자동', // 대사가 저절로 넘어가는 버튼
    skip: '빨리감기',
    close: '닫기',
    logTitle: '대사 기록', // 기록 창의 이름
    logEmpty: '지나온 대사가 여기 쌓입니다.', // 기록이 아직 없을 때
    narrator: '', // 나레이션일 때 대사 창에 보이는 이름. 비우면 이름 없이 나옵니다
    unknownSpeaker: '???', // 이름을 모르는 사람의 이름표
    sound: '소리 켬',
    soundOff: '소리 끔',
    clickToContinue: '클릭해서 계속', // 화면에는 ▼ 로 보이고, 화면 읽기 프로그램이 읽는 글자입니다
  },

  // 편지 화면
  bottles: {
    title: '편지', // 병이 떠 있는 창의 이름
    filterTitle: '보낸 사람', // 왼쪽 목록 창의 이름
    allLabel: '전체',
    hint: '병을 누르면 편지가 열립니다.',
    countLabel: '{n}통', // 편지 개수. {n} 자리에 숫자가 들어갑니다
    empty: '아직 편지가 없습니다.',
    background: 'sea', // 배경 이름 (backgrounds.js)
  },

  // 인물 화면
  characters: {
    title: '인물',
    profileTitle: '소개',
    expressionLabel: '표정',
    traitsLabel: '특징',
    relationLabel: '관계',
    background: 'sea',
  },

  // 관계 화면
  relationship: {
    title: '관계',
    episodesTitle: '일화',
    thoughtsTitle: '서로의 생각', // 생각 창의 이름
    thoughtTitle: '{from}의 시선', // {from} 자리에 생각하는 사람, {to} 자리에 상대 이름이 들어갑니다
    background: 'sea', // 바탕화면에 깔리는 배경 (backgrounds.js 의 이름표)
    resetLayout: '창 자리 되돌리기', // 창을 옮긴 뒤 오른쪽 아래에 나오는 버튼
  },

  // 엔딩 화면과 엔딩 목록 화면
  endings: {
    title: '엔딩',
    sub: '', // 목록 위 설명 한 줄. 비우면 안 나옵니다
    locked: '???', // 아직 못 본 엔딩의 제목 자리
    lockedHint: '아직 보지 못한 엔딩입니다.',
    replay: '다시 보기',
    toTitle: '타이틀로',
    toList: '엔딩 목록',
    restart: '처음부터',
    background: 'sea',
    resetLabel: '기록 지우기',
    resetConfirm: '본 엔딩 기록을 모두 지울까요?', // 기록 지우기 전에 묻는 말
  },

  // 타이틀 화면 맨 아래 작은 한 줄 (만든 사람 이름 등). 비우면 안 나옵니다
  credits: '',
};
