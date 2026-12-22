/**
 * ==================================================================
 *  characters.js — 캐릭터 등록
 * ==================================================================
 *  여기에 캐릭터를 추가하면 스토리 / 캐릭터 소개 / 관계성 / 엔딩 화면 어디서든
 *  캐릭터 id 로 불러 쓸 수 있습니다. UI 코드는 고칠 필요가 없습니다.
 *
 *  ▸ 객체의 key (예: mermaid, girl) 가 캐릭터 id 입니다.
 *    story.js 등에서 speaker: 'mermaid' 처럼 이 id 로 부릅니다.
 *  ▸ 캐릭터 소개 화면의 순서 = 이 객체에 적힌 순서입니다.
 *
 *  필드 설명
 *  ------------------------------------------------------------------
 *  name              대화창 이름표에 표시되는 이름 (필수)
 *  fullName          소개 화면에 크게 표시되는 이름 (없으면 name 사용)
 *  nameEn            소개 화면의 영문/보조 이름 (선택)
 *  color             이름표, 강조선 등에 쓰는 대표 색 (CSS 색상)
 *  standing          표정 이름 → 스탠딩 이미지 경로 (src/assets 기준)
 *                    표정은 원하는 만큼 추가 가능. 이름은 자유 (예: smile, angry)
 *  defaultExpression standing 중 기본으로 쓸 표정 이름
 *  face              (선택) 표정 이름 → 얼굴(초상화) 이미지 경로. 스토리 화면 왼쪽 아래
 *                    초상화 창에 쓰입니다. 없으면 스탠딩 이미지에서 얼굴 부분을 확대해 보여 줌
 *  faceCrop          face 가 없을 때 스탠딩의 어디를 확대할지 { x, y, zoom }
 *                    x, y: 얼굴 중심 위치 (이미지 기준 %), zoom: 확대 배율
 *  scale             스탠딩 크기 배율 (1 = 장면 창 높이의 약 95%). 거대한 캐릭터는 1.2 등
 *  offsetY           스탠딩을 아래로 내리는 정도 (%). 양수면 아래로
 *  voiceBlip         (선택) 타이핑할 때 재생할 짧은 효과음 경로
 *
 *  profile           캐릭터 소개 화면에 쓰는 정보
 *    image           소개 화면 전용 일러스트 (없으면 기본 표정 스탠딩 사용)
 *    catchphrase     크게 보여 줄 대표 대사 한 줄
 *    description     소개 문단 (여러 줄이면 백틱 ` ` 을 쓰고 줄바꿈)
 *    fields          [{ label, value }] 형식의 프로필 항목. 개수 자유
 *    traits          특징 키워드 배열
 *    relation        다른 캐릭터와의 관계 한 줄 요약 [{ target: 캐릭터id, text }]
 *
 *  이미지가 아직 없으면 경로를 비워 두거나 틀려도 됩니다.
 *  자동으로 실루엣 대체 이미지가 표시됩니다.
 * ==================================================================
 */

export const characters = {
  mermaid: {
    name: '인어',
    fullName: '인어 (이름을 입력하세요)',
    nameEn: 'THE DEEP ONE',
    color: '#5fe0cf',
    standing: {
      default: 'characters/mermaid/default.svg',
      smile: 'characters/mermaid/smile.svg',
      dark: 'characters/mermaid/dark.svg',
    },
    defaultExpression: 'default',
    face: {}, // 예) { default: 'characters/mermaid/face_default.png' }
    faceCrop: { x: 50, y: 33, zoom: 1.25 },
    scale: 1.22,
    offsetY: 6,
    voiceBlip: null,
    profile: {
      image: null,
      catchphrase: '[대표 대사를 입력하세요]',
      description: `[더미 텍스트] 캐릭터 소개 문단을 src/data/characters.js 의 profile.description 에 입력하세요.
여러 줄로 써도 줄바꿈이 그대로 표시됩니다.`,
      fields: [
        { label: '종족', value: '[입력]' },
        { label: '나이', value: '[입력]' },
        { label: '키', value: '[입력]' },
        { label: '서식지', value: '[입력]' },
        { label: '좋아하는 것', value: '[입력]' },
      ],
      traits: ['키워드 1', '키워드 2', '키워드 3'],
      relation: [{ target: 'girl', text: '[관계 한 줄 요약을 입력하세요]' }],
    },
  },

  girl: {
    name: '소녀',
    fullName: '소녀 (이름을 입력하세요)',
    nameEn: 'THE GIRL ON THE SHORE',
    color: '#9cc8ff',
    standing: {
      default: 'characters/girl/default.svg',
      smile: 'characters/girl/smile.svg',
      surprised: 'characters/girl/surprised.svg',
      blush: 'characters/girl/blush.svg',
    },
    defaultExpression: 'default',
    face: {},
    faceCrop: { x: 50, y: 30, zoom: 1.5 },
    scale: 0.92,
    offsetY: 0,
    voiceBlip: null,
    profile: {
      image: null,
      catchphrase: '[대표 대사를 입력하세요]',
      description: `[더미 텍스트] 캐릭터 소개 문단을 입력하세요.`,
      fields: [
        { label: '학년', value: '[입력]' },
        { label: '나이', value: '[입력]' },
        { label: '키', value: '[입력]' },
        { label: '생일', value: '[입력]' },
        { label: '좋아하는 것', value: '[입력]' },
      ],
      traits: ['키워드 1', '키워드 2', '키워드 3'],
      relation: [{ target: 'mermaid', text: '[관계 한 줄 요약을 입력하세요]' }],
    },
  },
};
