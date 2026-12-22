# Abyss Bottle — 자캐 커플 미연시풍 웹사이트 템플릿

바다 · 심해 · 유리병을 테마로 한 **레트로 미연시(비주얼 노벨)풍 인터랙티브 웹사이트 템플릿**입니다.
화면 전체가 1280×800 "게임 창"이고, 그 안에 타이틀 바가 달린 액자 창(장면 창 · 대사 창 · 상태 창 · 초상화 창 · 명령 메뉴)이 배치됩니다. 글꼴은 픽셀 글꼴 [Galmuri](https://github.com/quiple/galmuri)(SIL OFL)를 씁니다.
`src/data` 폴더의 파일에 캐릭터, 대사, 배경, 이미지 경로를 적는 것만으로 나만의 사이트를 만들 수 있습니다.
UI 코드(`components`, `pages`)는 고치지 않아도 됩니다.

> 지금 들어 있는 캐릭터 그림(`PLACEHOLDER` 라고 적힌 SVG)과 `[더미]` 텍스트는 레이아웃 확인용입니다. 전부 지우고 직접 쓴 내용으로 바꾸세요.

## 목차

1. [프로젝트 실행 방법](#1-프로젝트-실행-방법)
2. [전체 폴더 구조](#2-전체-폴더-구조)
3. [캐릭터 추가 방법](#3-캐릭터-추가-방법)
4. [캐릭터 표정 이미지 추가 방법](#4-캐릭터-표정-이미지-추가-방법)
5. [새로운 배경 추가 방법](#5-새로운-배경-추가-방법)
6. [스토리 장면 추가 방법](#6-스토리-장면-추가-방법)
7. [대사 및 선택지 작성 방법](#7-대사-및-선택지-작성-방법)
8. [유리병 콘텐츠 추가 방법](#8-유리병-콘텐츠-추가-방법)
9. [새로운 엔딩 추가 방법](#9-새로운-엔딩-추가-방법)
10. [애니메이션 속도 및 효과 수정 방법](#10-애니메이션-속도-및-효과-수정-방법)
11. [그 밖의 수정: 문구, 관계성 페이지, 사운드, 배포](#11-그-밖의-수정)
12. [문제가 생겼을 때](#12-문제가-생겼을-때)

---

## 1. 프로젝트 실행 방법

[Node.js](https://nodejs.org) 20 이상이 필요합니다.

```bash
npm install        # 처음 한 번만: 필요한 패키지 설치
npm run dev        # 개발 서버 실행 → 터미널에 나오는 주소(보통 http://localhost:5173)를 브라우저로 열기
```

개발 서버가 켜져 있는 동안 `src/data` 의 파일을 저장하면 브라우저에 바로 반영됩니다.

```bash
npm run build      # 배포용 파일을 dist 폴더에 만들기
npm run preview    # 만든 dist 를 미리 보기
```

### 화면 구성 (스토리)

```
┌ 메뉴 바: 이야기(S) 유리병 편지(B) 인물 소개(C) 관계(R) 엔딩 목록(E) ─────── 소리 ┐
│┌ 상태 ──┐┌ 장소 이름 ───────────────────────────── CHAPTER ┐│
││장소/변수││                                                ││
│├ 명령 ──┤│   장면 창: 배경 + 캐릭터 스탠딩 + CG              ││
││기록 자동││                                                ││
││빨리감기 │└────────────────────────────────────────────────┘│
│├ 이름 ──┤┌────────────────────────────────────────────────┐│
││ 초상화 ││ 【이름】 대사 …  /  선택지: ▶1. … 2. … 3. …       ││
│└────────┘└────────────────────────────────────────────────┘│
└────────────────────────────────────────────────────────────┘
```

### 조작 방법

| 조작 | 동작 |
| --- | --- |
| 클릭 / `Space` / `Enter` | 타이핑 중이면 문장 전체 표시, 다 나왔으면 다음 대사 |
| 선택지: 마우스 / `↑` `↓` + `Enter` / 숫자 `1`~`9` | 선택 (Space 는 실수 방지를 위해 선택하지 않음) |
| 마우스 휠 위로 / `L` | 대사 기록 |
| `A` | 자동 진행 켜기/끄기 |
| `S` | 빨리감기 켜기/끄기 (선택지에서 자동으로 멈춤) |
| `Alt` + 메뉴 글자 | 메뉴 바 이동 (예: `Alt+B` 유리병 편지) |
| 타이틀 / 인물 화면: `↑` `↓` | 목록 이동 |
| `Esc` | 기록 / 편지 닫기 |

---

## 2. 전체 폴더 구조

```
src/
├── assets/                  ← 이미지·사운드 파일을 넣는 곳
│   ├── backgrounds/           배경 이미지
│   ├── characters/            캐릭터 스탠딩 (캐릭터마다 폴더 하나 추천)
│   ├── illustrations/         이벤트 CG, 엔딩 일러스트, 관계성 일화 그림
│   ├── bottles/               유리병 그림 / 편지 속 그림
│   └── sounds/                배경음, 효과음
│
├── data/                    ← ★ 콘텐츠는 전부 여기서 수정 ★
│   ├── site.js                사이트 제목, 메뉴, 버튼 문구
│   ├── settings.js            타이핑 속도, 전환 시간, 입자 개수 등 연출 설정
│   ├── characters.js          캐릭터 (이름, 색, 표정 이미지, 프로필)
│   ├── backgrounds.js         배경 (이미지, 그라데이션, 바다 효과)
│   ├── story.js               스토리 장면 / 대사 / 선택지 / 분기
│   ├── memories.js            유리병 편지
│   ├── endings.js             엔딩
│   └── relationship.js        관계성 소개 페이지
│
├── components/              ← 화면 부품 (보통은 고칠 필요 없음)
│   ├── common/                공통: Panel(액자 창), GameWindow(1280×800 창), MenuBar, 안전한 이미지, 전환 커튼
│   ├── dialogue/              VisualNovelPlayer(스토리 화면 조립), 대사 창(선택지 포함), 상태 창, 기록, CG
│   ├── character/             스탠딩, 무대 배치, 초상화(얼굴 창), 이미지 없을 때 실루엣
│   ├── memories/              유리병, 편지 팝업
│   └── effects/               바다 배경, 파도, 빛줄기, 물빛, 물방울 입자, 화면 효과
│
├── hooks/
│   ├── useStoryEngine.js      스토리 진행 엔진 (장면/대사/선택지/변수/분기)
│   ├── useTransition.js       페이지 이동 + 물결 전환 효과 (#/주소 동기화)
│   ├── useTypewriter.js       대사 타이핑 효과
│   └── useReducedMotion.js    "동작 줄이기" 설정 감지
│
├── pages/                   ← 페이지 (타이틀, 스토리, 유리병, 캐릭터, 관계, 엔딩, 엔딩 목록)
│   └── index.js               페이지 등록표
│
├── utils/
│   ├── assets.js              '경로 문자열' → 실제 이미지 URL 변환
│   ├── audio.js               배경음 / 효과음 / 음소거
│   ├── storage.js             엔딩 달성 기록 (브라우저 저장)
│   └── validateData.js        데이터 오타 검사 (개발 모드에서 콘솔에 경고)
│
├── styles/
│   ├── global.css             색상 변수, 픽셀 글꼴, 게임 창, 액자 패널, 명령 버튼, 메뉴 바
│   ├── animation.css          애니메이션 속도 변수, 바다 효과, 키프레임
│   ├── visual-novel.css       스토리 화면 칸 배치 (상태/명령/초상화/장면/대사 창)
│   └── pages.css              타이틀·유리병·인물·관계·엔딩 화면 칸 배치
│
├── assets/fonts/            Galmuri 픽셀 글꼴 (OFL 라이선스 파일 포함)
│
├── App.jsx                  페이지 전환 틀
└── main.jsx                 시작 파일
```

### 이미지 경로 쓰는 법 (모든 데이터 파일 공통)

이미지를 `src/assets` 안에 넣고, 데이터 파일에는 **`src/assets` 뒤의 경로만** 문자열로 적습니다. `import` 문은 필요 없습니다.

```
파일 위치:  src/assets/characters/girl/smile.png
데이터에:   'characters/girl/smile.png'
```

- 지원 형식: `png jpg jpeg gif webp avif svg` (사운드는 `mp3 ogg wav m4a`)
- 파일 이름의 대소문자까지 똑같아야 합니다.
- `https://...` 로 시작하는 인터넷 주소도 쓸 수 있습니다.
- **경로가 틀리거나 파일이 없어도 화면은 깨지지 않습니다.** 캐릭터는 실루엣, 배경은 그라데이션, CG는 안내 패널로 대신 보이고, 개발 모드에서는 콘솔(F12)에 어떤 파일이 없는지 경고가 뜹니다.

---

## 3. 캐릭터 추가 방법

`src/data/characters.js` 의 `characters` 객체에 항목을 하나 추가합니다.
**객체의 key(아래의 `friend`)가 캐릭터 id** 이고, 스토리에서는 이 id 로 캐릭터를 부릅니다.

```js
export const characters = {
  mermaid: { /* ... 기존 캐릭터 ... */ },
  girl: { /* ... */ },

  // ▼ 새 캐릭터
  friend: {
    name: '친구',                    // 대화창 이름표
    fullName: '홍길동',              // 캐릭터 소개 화면의 큰 이름
    nameEn: 'BEST FRIEND',           // 소개 화면 보조 이름
    color: '#ffb3c7',                // 이름표·강조 색
    standing: {
      default: 'characters/friend/default.png',
      smile: 'characters/friend/smile.png',
    },
    defaultExpression: 'default',
    face: {                          // (선택) 초상화 창에 쓸 얼굴 이미지
      default: 'characters/friend/face_default.png',
    },
    faceCrop: { x: 50, y: 25, zoom: 1.5 }, // face 가 없을 때 스탠딩에서 얼굴을 잘라 보여 줄 위치
    scale: 1,                        // 스탠딩 크기 (거대한 캐릭터면 1.2 ~ 1.4)
    offsetY: 0,                      // 양수면 아래로 내려감 (%)
    profile: {
      image: null,                   // 소개 화면 전용 일러스트 (없으면 기본 표정)
      catchphrase: '대표 대사',
      description: `소개 문단
줄바꿈도 됩니다.`,
      fields: [
        { label: '나이', value: '17' },
        { label: '키', value: '160cm' },
      ],
      traits: ['밝음', '수다쟁이'],
      relation: [{ target: 'girl', text: '소꿉친구' }],
    },
  },
};
```

이것만으로 캐릭터 소개 화면에 탭이 생기고, 스토리에서 `speaker: 'friend'` 로 말하게 할 수 있습니다.
소개 화면의 순서는 객체에 적힌 순서입니다.

---

## 4. 캐릭터 표정 이미지 추가 방법

1. 이미지를 `src/assets/characters/<캐릭터id>/` 에 넣습니다.
   예: `src/assets/characters/girl/angry.png`
2. `characters.js` 에서 그 캐릭터의 `standing` 에 **표정 이름: 경로** 를 추가합니다.

```js
girl: {
  standing: {
    default: 'characters/girl/default.png',
    smile: 'characters/girl/smile.png',
    angry: 'characters/girl/angry.png',   // ← 추가
  },
```

3. 스토리 대사에서 `expression: 'angry'` 로 사용합니다. 인물 소개 화면의 표정 버튼에도 자동으로 추가됩니다.

### 초상화(얼굴) 창

스토리 화면 왼쪽 아래 창에는 말하는 캐릭터의 얼굴이 표정과 함께 나옵니다.

- 얼굴 전용 이미지를 쓰려면 `face` 에 표정 이름별로 경로를 적습니다 (권장 비율 약 3:2 가로).
  ```js
  face: { default: 'characters/girl/face_default.png', smile: 'characters/girl/face_smile.png' },
  ```
- `face` 가 비어 있으면 스탠딩 이미지에서 `faceCrop` 위치를 확대해 씁니다. 얼굴이 잘리면 `y`(위아래 %)와 `zoom`(확대 배율)을 조절하세요.

```js
{ speaker: 'girl', expression: 'angry', text: '정말 화났어!' },
```

**스탠딩 이미지 팁**

- 배경이 투명한 PNG/WebP 를 권장합니다.
- 모든 표정 이미지는 **같은 크기·같은 위치**로 만들어야 표정이 바뀔 때 몸이 움직이지 않습니다.
- 이미지는 아래쪽 가운데를 기준으로 화면 높이에 맞춰 배치됩니다. 너무 작거나 크면 `scale`, 위치가 어긋나면 `offsetY` 로 조절하세요.

---

## 5. 새로운 배경 추가 방법

1. 이미지를 `src/assets/backgrounds/` 에 넣습니다. (이미지 없이 그라데이션만으로도 됩니다)
2. `src/data/backgrounds.js` 에 항목을 추가합니다. key 가 배경 id 입니다.

```js
export const backgrounds = {
  // ...
  coral_reef: {
    label: '산호초',                                   // 메모용
    image: 'backgrounds/coral_reef.jpg',               // 없으면 null
    gradient: 'linear-gradient(180deg, #2fb5c0, #0b3767)', // 이미지 로딩 전/없을 때
    overlay: 'rgba(4,16,31,.25)',                      // 이미지 위에 덮는 색 (글씨가 잘 보이게)
    bgm: null,                                         // 이 배경의 배경음 (선택)
    effects: {
      waves: false,     // 화면 아래 파도
      rays: true,       // 위에서 내려오는 빛줄기
      caustics: true,   // 일렁이는 물빛 무늬
      bubbles: 30,      // 물방울 개수 (0 = 끔)
      dust: 40,         // 빛 먼지 개수 (0 = 끔)
      tone: 'surface',  // 'surface' | 'deep' | 'abyss' | 'dusk'
    },
  },
};
```

3. 장면·엔딩·페이지에서 `background: 'coral_reef'` 로 사용합니다.

각 페이지(타이틀, 유리병, 캐릭터, 관계, 엔딩 목록)의 배경은 `src/data/site.js` 에서 바꿉니다.

```js
title: { background: 'coral_reef', /* ... */ },
```

---

## 6. 스토리 장면 추가 방법

스토리는 `src/data/story.js` 에 있습니다. **장면(scene)** 들이 id 로 서로 연결되는 구조입니다.

```js
export const storyStart = 'prologue';          // 처음 시작할 장면 id

export const initialVariables = {              // 선택지로 바뀌는 변수와 시작 값
  affection: 0,
};

export const scenes = {
  prologue: {
    title: '해변',                             // 장면 창 타이틀 바 / 상태 창의 장소 이름 (없으면 배경 label)
    chapter: 'PROLOGUE',                       // 타이틀 바 오른쪽 작은 글씨
    background: 'shore',                       // 배경 id
    characters: [                              // 장면 시작 시 서 있는 캐릭터
      { id: 'girl', position: 'left', expression: 'default' },
    ],
    lines: [ /* 대사 목록 (7장 참고) */ ],
    next: 'chapter1',                          // 대사가 끝나면 이동할 장면 id
  },

  chapter1: {
    background: 'deep_sea',
    // characters 를 생략하면 이전 장면의 캐릭터가 그대로 남아 있습니다
    lines: [ /* ... */ ],
    choices: [ /* 선택지 (7장 참고) */ ],
  },
};
```

### 장면이 끝난 뒤 이동 규칙

장면의 대사가 모두 끝나면 다음 순서로 확인합니다.

1. `choices` 가 있으면 → 선택지를 보여 줌
2. `ending: 'end01'` 이 있으면 → 그 엔딩으로
3. `next` 가 있으면 → 그 장면(또는 조건에 맞는 곳)으로
4. 아무것도 없으면 → 스토리 종료 (엔딩 목록 화면으로)

### 새 장면 추가 예시

```js
export const scenes = {
  // ...기존 장면들...
  beach_night: {
    background: 'twilight_sea',
    characters: [
      { id: 'girl', position: 'left' },
      { id: 'mermaid', position: 'right', expression: 'smile' },
    ],
    lines: [
      { text: '밤바다는 조용했다.' },
      { speaker: 'girl', text: '오늘은 별이 많네.' },
    ],
    next: 'final',
  },
};
```

그리고 다른 장면의 `next` 나 선택지의 `next` 를 `'beach_night'` 로 바꿔 연결하면 됩니다.

---

## 7. 대사 및 선택지 작성 방법

### 상태 창에 변수 보여 주기

왼쪽 위 상태 창에는 장소와 변수가 표시됩니다. 어떤 변수를 어떻게 보일지는 `src/data/site.js` 의 `story.status` 에서 정합니다.

```js
story: {
  status: [
    { label: '호감', var: 'affection', type: 'gauge', max: 5 },  // ■■□□□ 막대
    { label: '두려움', var: 'fear', type: 'number' },             // 숫자
    { label: '비밀', var: 'secret', hidden: true },               // 숨김
  ],
},
```

### 대사(line)

`text` 외에는 전부 선택입니다. 필요한 것만 적으세요.

```js
lines: [
  // 나레이션 (speaker 없음)
  { text: '파도가 유리병을 밀어 올렸다.' },

  // 캐릭터 대사 + 표정 변경
  { speaker: 'girl', expression: 'surprised', text: '이게 뭐지?' },

  // 이름 숨기기
  { speaker: 'mermaid', name: '???', text: '…그건 내 편지야.' },

  // 등장하면서 말하기 (position: far-left / left / center / right / far-right)
  { speaker: 'mermaid', enter: { id: 'mermaid', position: 'right', expression: 'default' }, text: '안녕.' },

  // 퇴장 / 이동
  { exit: 'girl', text: '소녀는 뒤돌아 달려갔다.' },
  { move: { id: 'mermaid', position: 'center' }, speaker: 'mermaid', text: '기다려.' },

  // 여러 캐릭터 표정 동시 변경
  { expressions: { girl: 'blush', mermaid: 'smile' }, text: '두 사람은 동시에 웃었다.' },

  // 배경 전환 / 이벤트 CG / 화면 효과
  { background: 'deep_sea', text: '깊이, 더 깊이.' },
  { cg: 'illustrations/cg_hand.png', text: '차가운 손이 닿았다.' },
  { cg: null, text: '(CG 닫기)' },
  { effect: 'shake', text: '쿵!' },            // shake | flash | dark | ripple

  // 사운드
  { bgm: 'sounds/deep.mp3', sfx: 'sounds/splash.mp3', text: '첨벙.' },

  // 대사 중에 변수 바꾸기
  { add: { affection: 1 }, text: '(호감도가 올랐다)' },
];
```

- 대사에 줄바꿈을 넣으려면 `\n` 을 쓰거나, 따옴표 대신 백틱(`` ` ``)으로 감싸고 실제로 줄을 바꾸세요.
- `text` 가 없는 줄(예: `{ background: 'abyss' }`)은 연출만 하고 자동으로 다음 줄로 넘어갑니다.
- 말하는 캐릭터는 밝게, 나머지는 살짝 어둡게 표시됩니다.

### 선택지(choices)

```js
choices: [
  // 장면으로 이동 + 변수 더하기
  { text: '손을 잡는다', add: { affection: 1 }, next: 'take_hand' },

  // 값을 직접 지정
  { text: '도망친다', set: { ranAway: true }, next: 'run' },

  // 바로 엔딩으로
  { text: '바다로 뛰어든다', ending: 'end02' },

  // 조건을 만족할 때만 보이는 선택지
  { text: '이름을 부른다', if: (v) => v.affection >= 2, next: 'call_name' },
],
```

### 조건 분기 (변수에 따라 다른 곳으로)

`next` 에 배열을 쓰면 **위에서부터 처음으로 조건이 맞는 곳**으로 이동합니다. `if` 가 없는 항목은 "그 외 전부"입니다.

```js
next: [
  { if: (v) => v.affection >= 3, ending: 'end01' },     // 호감 3 이상 → END 01
  { if: (v) => v.ranAway === true, scene: 'alone' },    // 도망쳤으면 → alone 장면
  { ending: 'end02' },                                   // 그 외 → END 02
],
```

`v` 는 현재 변수입니다(`initialVariables` 에 적은 이름들). `>=`, `<`, `===`, `&&`(그리고), `||`(또는) 를 쓸 수 있습니다.

---

## 8. 유리병 콘텐츠 추가 방법

`src/data/memories.js` 를 엽니다.

### 작성자 종류 (bottleAuthors)

```js
export const bottleAuthors = {
  mermaid: { label: '인어', character: 'mermaid', glass: '#4fd6c4', paper: '#e8f1ec', ink: '#14394a' },
  sea:     { label: '바다', glass: '#6f86c9', paper: '#dfe6f2', ink: '#1d2a4d' },
  // 새 작성자
  moon:    { label: '달', glass: '#f3e6a8', paper: '#fffbea', ink: '#3b3420' },
};
```

- `glass` 유리병 색, `paper` 편지지 색, `ink` 글씨 색
- `character` 를 적으면 편지 서명에 그 캐릭터 이름이 나옵니다.
- 작성자를 추가하면 유리병 화면의 필터 버튼도 자동으로 생깁니다.

### 유리병 (bottles)

```js
export const bottles = [
  {
    id: 'letter-07',                 // 겹치지 않는 영문 id
    author: 'moon',                  // bottleAuthors 의 key
    title: '달이 본 것',
    date: '여름의 끝',               // 선택
    content: `편지 내용을 씁니다.
줄바꿈이 그대로 보입니다.`,
    image: 'bottles/moon.png',       // 선택: 편지 안 그림
    bottleImage: null,               // 선택: 기본 병 그림 대신 쓸 이미지
    position: { x: 30, y: 60 },      // 선택: 위치(%) — 생략하면 자동 배치
    size: 1.1,                       // 선택: 크기 배율
  },
];
```

배열 순서대로 하나씩 떠오릅니다.

---

## 9. 새로운 엔딩 추가 방법

1. `src/data/endings.js` 에 항목을 추가합니다. key 가 엔딩 id 입니다.

```js
export const endings = {
  end01: { /* ... */ },
  end02: { /* ... */ },

  end03: {
    code: 'END 03',
    title: '함께 떠나기',
    subtitle: 'Drifting Together',
    theme: 'tide',                    // 'tide'(밝음) | 'abyss'(붉고 어두움)
    background: 'ending_01',          // 엔딩 대사 배경
    characters: [{ id: 'girl', position: 'center', expression: 'smile' }],
    bgm: null,
    lines: [                          // story.js 대사와 같은 형식
      { text: '두 사람은 수평선 너머로 헤엄쳐 갔다.' },
      { cg: 'illustrations/end03.png', speaker: 'girl', text: '어디까지 갈까?' },
    ],
    illustration: 'illustrations/end03.png', // 엔딩 카드 뒤에 깔리는 그림
    epilogue: `그 후의 이야기.`,
  },
};
```

2. 스토리에서 이 엔딩으로 가는 길을 만듭니다.

```js
// 선택지로
{ text: '함께 간다', ending: 'end03' },
// 또는 장면 끝 조건 분기로
next: [{ if: (v) => v.affection >= 5, ending: 'end03' }, { ending: 'end02' }],
```

엔딩 흐름: 엔딩 대사 재생 → 엔딩 카드(코드, 제목, 부제, 에필로그, 버튼).
도달한 엔딩은 브라우저에 기록되어 **엔딩 목록** 화면에서 고른 뒤 "다시 보기"(또는 더블클릭)로 다시 볼 수 있고, 도달하지 않은 엔딩은 `???` 로 가려집니다. (기록은 엔딩 목록 하단 "기록 초기화"로 지울 수 있습니다)

---

## 10. 애니메이션 속도 및 효과 수정 방법

### JS 연출 — `src/data/settings.js`

```js
export const settings = {
  screen: { width: 1280, height: 800 },   // 게임 창 크기 (브라우저에 맞춰 확대·축소)
  skip: { interval: 70 },                 // 빨리감기 속도 (ms)
  typing: {
    charsPerSecond: 38,      // 타이핑 속도 (클수록 빠름, 0 이면 한 번에 표시)
    punctuationPause: 160,   // 마침표·쉼표 뒤 멈춤 (ms)
  },
  auto: { baseDelay: 1200, perCharDelay: 35 },   // AUTO 모드 대기 시간
  transition: {
    pageCurtain: 900,        // 페이지 전환 물결 커튼 (ms)
    backgroundFade: 1.4,     // 배경 전환 (초)
    characterEnter: 0.7,     // 캐릭터 등장/퇴장 (초)
    expressionFade: 0.35,    // 표정 전환 (초)
    cgFade: 1.0,             // CG 페이드 (초)
  },
  particles: { bubbles: 36, dust: 50, maxDevicePixelRatio: 1.5 },
  bottles: { enterStagger: 0.12 },               // 유리병이 하나씩 떠오르는 간격 (초)
  reducedMotion: 'auto',     // 'auto' | true | false
};
```

### 반복 애니메이션 — `src/styles/animation.css` 맨 위

```css
:root {
  --anim-wave: 14s;          /* 파도 흐름 (클수록 느림) */
  --anim-wave-bob: 6s;       /* 파도 출렁임 */
  --anim-caustics: 18s;      /* 물빛 무늬 */
  --anim-ray: 10s;           /* 빛줄기 흔들림 */
  --anim-char-bob: 7s;       /* 캐릭터 둥실거림 */
  --anim-bottle-bob: 4.5s;   /* 유리병 흔들림 */
  --anim-shake: 0.5s;        /* 화면 흔들림 */
}
```

### 창 배치 / 색

- 스토리 화면 칸 크기: `src/styles/visual-novel.css` 의 `.vn` → `grid-template-columns: 250px 1fr;` (왼쪽 칸 너비), `grid-template-rows: 1fr 214px;` (대사 창 높이)
- 다른 화면의 칸 크기: `src/styles/pages.css` 의 각 화면 `grid-template-columns`
- 액자 색: `src/styles/global.css` 맨 위의 `--frame-dark`, `--frame-mid`, `--frame-light`, `--bar-top`, `--bar-bottom`, `--panel-body`
- 종이 창(편지·엔딩 카드) 색: `--paper`, `--paper-bar-top`, `--paper-bar-bottom`
- 바탕 물결무늬: `global.css` 의 `.gw` 배경

### 효과 켜고 끄기

- 배경별 파도/빛/물방울: `backgrounds.js` 의 `effects`
- 캐릭터 둥실거림을 끄려면 `animation.css` 에서 `--anim-char-bob: 0s;`
- 전체 색감: `src/styles/global.css` 맨 위 `:root` 의 색 변수 (`--c-aqua`, `--c-deep` 등)
- 성능이 느리면 `particles` 숫자와 배경의 `bubbles`, `dust` 를 줄이세요.

OS 에서 "동작 줄이기"를 켠 사용자에게는 반복 애니메이션과 입자 수가 자동으로 줄어듭니다.

---

## 11. 그 밖의 수정

### 사이트 문구 / 메뉴 — `src/data/site.js`

타이틀, 부제, 시작 버튼, 메뉴 이름(과 단축키 글자 `key`), 창 타이틀 바 이름, 버튼 문구, 크레딧 등 화면의 모든 UI 문구가 여기 있습니다.
로고 이미지를 쓰려면 `title.logo: 'illustrations/logo.png'`.

### 관계성 페이지 — `src/data/relationship.js`

```js
export const relationship = {
  pair: ['mermaid', 'girl'],           // [왼쪽, 오른쪽] 캐릭터 id
  title: '관계 제목',
  subtitle: 'Between the Abyss and the Shore',
  intro: `소개 문단`,
  heroImage: null,                     // 두 사람이 함께 있는 그림 (없으면 스탠딩 2개)
  keywords: ['키워드', '...'],          // 키워드 태그
  thoughts: [                          // 서로에 대한 생각
    { from: 'mermaid', to: 'girl', text: '...' },
  ],
  episodes: [                          // 일화 목록 (왼쪽 목록에서 골라 오른쪽 창에 표시)
    {
      label: 'EPISODE 01',
      title: '처음 만난 날',
      illustration: 'illustrations/ep01.png',
      text: `본문`,
      dialogue: [{ speaker: 'girl', text: '짧은 대화' }],
    },
  ],
};
```

### 사운드

`src/assets/sounds/` 에 파일을 넣고 경로를 적습니다.

- 배경음: 장면의 `bgm`, 대사의 `bgm`, 엔딩의 `bgm` (`null` = 정지). 이것들이 지정되지 않았으면 그때 배경(`backgrounds.js`)의 `bgm` 이 재생됩니다. 타이틀 화면은 타이틀 배경의 `bgm` 을 씁니다.
- 효과음: 대사의 `sfx`
- 타이핑 소리: 캐릭터의 `voiceBlip`
- 브라우저 정책상 사용자가 한 번 클릭한 뒤부터 소리가 납니다. 메뉴 바 오른쪽 "소리" 버튼으로 끌 수 있습니다.

### 모바일

게임 창(1280×800)을 통째로 줄여서 보여 주므로 구도는 그대로 유지되지만, 세로 휴대폰 화면에서는 글씨가 작아집니다. 가로로 돌려 보는 것을 권장합니다.

### 배포 (GitHub Pages 등)

`vite.config.js` 의 `base: './'` 덕분에 `npm run build` 로 만든 `dist` 폴더를 어떤 하위 경로에 올려도 동작합니다.
페이지 주소는 `#/characters` 처럼 해시 방식이라 별도 서버 설정이 필요 없습니다.

### 새 페이지를 추가하고 싶다면 (개발자용)

1. `src/pages/` 에 컴포넌트를 만들고
2. `src/pages/index.js` 의 `pages` 에 등록한 뒤
3. `site.js` 의 `menu` 에 `{ page: '등록한key', label: '...', desc: '...' }` 를 추가합니다.

---

## 12. 문제가 생겼을 때

- **화면에 변화가 없다** → 파일을 저장했는지, 터미널에 빨간 에러가 없는지 확인하세요. 쉼표(`,`)나 괄호가 빠지면 에러가 납니다.
- **이미지가 실루엣으로 나온다** → 경로 오타입니다. 브라우저에서 `F12` → Console 탭에 `[asset] ... 찾지 못했습니다` 경고와 함께 정확한 경로가 나옵니다.
- **장면이 이어지지 않는다** → Console 의 `[데이터 검사]` 항목을 펼쳐 보세요. 없는 장면/캐릭터/배경/엔딩 id 를 알려 줍니다.
- **선택지가 안 보인다** → 그 선택지의 `if` 조건이 맞지 않는 것입니다. 모든 선택지가 숨겨지면 `next`/`ending` 으로 넘어갑니다.
- **엔딩 목록을 처음 상태로** → 엔딩 목록 화면의 "기록 초기화".

---

기술 스택: React 19 · Vite · Framer Motion · CSS (Canvas 입자 효과) · 글꼴 Galmuri (SIL Open Font License 1.1, `src/assets/fonts/OFL-Galmuri.md`)
