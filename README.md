# 미연시 틀

레트로 PC 미연시(비주얼 노벨) 화면의 **빈 틀**입니다. 이야기, 캐릭터, 엔딩, 창 색, 창 배치를 전부 데이터 파일에서 직접 정합니다. 정해진 줄거리나 엔딩은 없습니다.

들어 있는 예시 데이터(캐릭터 2명, 장면 2개, 엔딩 2개)는 동작 확인용입니다. 지우고 새로 쓰면 됩니다.

## 목차

1. [실행 방법](#1-실행-방법)
2. [어디를 고치면 되나](#2-어디를-고치면-되나)
3. [캐릭터](#3-캐릭터)
4. [배경](#4-배경)
5. [스토리: 장면](#5-스토리-장면)
6. [스토리: 대사와 선택지](#6-스토리-대사와-선택지)
7. [변수와 조건 분기](#7-변수와-조건-분기)
8. [엔딩](#8-엔딩)
9. [창 색 (테마)](#9-창-색-테마)
10. [창 배치](#10-창-배치)
11. [메뉴와 화면 켜고 끄기](#11-메뉴와-화면-켜고-끄기)
12. [편지 화면](#12-편지-화면)
13. [관계 화면](#13-관계-화면)
14. [연출 속도와 효과](#14-연출-속도와-효과)
15. [사운드](#15-사운드)
16. [배포](#16-배포)
17. [문제가 생겼을 때](#17-문제가-생겼을-때)

---

## 1. 실행 방법

[Node.js](https://nodejs.org) 20 이상이 필요합니다.

```bash
npm install        # 처음 한 번만
npm run dev        # 개발 서버 → 터미널에 나오는 주소(보통 http://localhost:5173)를 브라우저로 열기
```

개발 서버가 켜진 동안 `src/data` 파일을 저장하면 브라우저에 바로 반영됩니다.

```bash
npm run build      # 배포용 파일을 dist 폴더에 만들기
npm run preview    # dist 미리 보기
```

**개발 중(`npm run dev`)에만** 비어 있는 칸에 "어느 파일의 어디를 채우면 되는지" 작은 안내가 보입니다. 예: 배경 이미지가 없으면 장면 창 구석에 `backgrounds.js › sea › image`. 배포본(`npm run build`)에는 이 안내가 나오지 않습니다.

### 조작

| 조작 | 동작 |
| --- | --- |
| 클릭 / `Space` / `Enter` | 타이핑 중이면 문장 전체 표시, 다 나왔으면 다음 대사 |
| 선택지: 마우스 / `↑` `↓` + `Enter` / 숫자 `1`~`9` | 선택 (Space 는 실수 방지를 위해 선택하지 않음) |
| 마우스 휠 위로 / `L` | 대사 기록 |
| `A` | 자동 진행 |
| `S` | 빨리감기 (선택지에서 멈춤) |
| `Alt` + 메뉴 글자 | 메뉴 이동 (예: `Alt+C` 인물) |
| `Esc` | 기록 / 편지 닫기 |

---

## 2. 어디를 고치면 되나

콘텐츠와 모양은 전부 `src/data` 에 있습니다. 코드는 고칠 필요가 없습니다.

| 파일 | 내용 |
| --- | --- |
| `site.js` | 제목, 메뉴, 버튼·창 이름, **창 배치**, 상태 창에 보일 변수 |
| `theme.js` | **창 색**과 글꼴. 장면·엔딩마다 바꿀 수 있음 |
| `characters.js` | 캐릭터 (이름, 색, 표정 이미지, 소개) |
| `backgrounds.js` | 배경 |
| `story.js` | 장면, 대사, 선택지, 변수, 분기 |
| `endings.js` | 엔딩의 개수·이름·조건·연출 |
| `memories.js` | 편지 화면 |
| `relationship.js` | 관계 화면 |
| `settings.js` | 타이핑 속도, 전환 시간 같은 연출 숫자 |

이미지와 소리는 `src/assets` 에 넣고, 데이터 파일에는 **`src/assets/` 뒤의 경로만** 적습니다.

```
파일 위치:  src/assets/characters/char1/smile.png
데이터에:   'characters/char1/smile.png'
```

- 형식: `png jpg jpeg gif webp avif svg`, 소리는 `mp3 ogg wav m4a`
- 대소문자까지 같아야 합니다. `https://...` 주소도 됩니다.
- 파일이 없거나 경로가 틀려도 화면은 깨지지 않습니다. 캐릭터는 실루엣, 배경은 `color` 단색으로 대신 나옵니다.

<details>
<summary>전체 폴더 구조</summary>

```
src/
├── assets/            이미지·소리·글꼴
├── data/              ← 콘텐츠와 모양 (여기만 고치면 됨)
├── components/
│   ├── common/          Panel(창), GameWindow(1280×800), MenuBar, SafeImage, DevNote, PageCurtain
│   ├── dialogue/        VisualNovelPlayer(스토리 화면 조립), TextWindow(대사·선택지), StatusPanel, BacklogPanel, CGLayer
│   ├── character/       Stage(무대), CharacterStanding, Portrait(얼굴 창), CharacterPlaceholder
│   ├── memories/        편지 병, 편지 창
│   └── effects/         SceneBackground, 바다 연출(파도·빛줄기·물빛·입자), 화면 효과
├── hooks/             useStoryEngine(진행 엔진), useTransition(페이지 이동), useTypewriter
├── pages/             화면들 + index.js(등록표)
├── utils/             assets(경로→URL), theme(테마→CSS 변수), audio, storage(엔딩 기록), validateData
└── styles/            global(창·버튼·목록), visual-novel(스토리 화면), pages(다른 화면), animation
```

</details>

---

## 3. 캐릭터

`src/data/characters.js`. 객체의 key 가 캐릭터 id 이고, 스토리에서 `speaker: 'char1'` 처럼 부릅니다. 몇 명이든 추가할 수 있고 인물 화면에는 적힌 순서대로 나옵니다.

```js
export const characters = {
  hana: {
    name: '하나',                 // 이름표
    fullName: '김하나',           // (선택) 인물 화면의 큰 이름
    subName: 'Hana',              // (선택) 그 아래 작은 이름
    color: '#ffb3c7',             // 이름표 색
    standing: {                   // 표정 이름: 이미지. 표정 이름은 마음대로
      default: 'characters/hana/default.png',
      smile: 'characters/hana/smile.png',
      angry: 'characters/hana/angry.png',
    },
    defaultExpression: 'default',
    face: {},                     // (선택) 얼굴 창 전용 이미지. 표정 이름별로
    faceCrop: { x: 50, y: 22, zoom: 1.8 }, // face 가 없을 때 스탠딩의 어디를 확대할지
    scale: 1,                     // 스탠딩 크기 (큰 캐릭터면 1.2~1.4)
    offsetY: 0,                   // 아래로 내리기 (%)
    float: false,                 // true 면 천천히 위아래로 흔들림
    voiceBlip: '',                // (선택) 글자가 찍힐 때 나는 소리
    profile: {
      image: '',                  // (선택) 소개 화면 전용 그림
      quote: '',                  // 대표 대사
      description: '',            // 소개 글 (백틱 ` 으로 감싸면 줄바꿈)
      fields: [                   // 표. 항목 수 자유, value 가 빈 줄은 숨김
        { label: '나이', value: '17' },
      ],
      tags: ['특징', '단어'],
      relation: [{ target: 'char2', text: '한 줄 관계' }],
    },
  },
};
```

비워 둔 항목은 인물 화면에서 자리째 사라집니다.

**표정 추가**: 이미지를 넣고 `standing` 에 한 줄 추가 → 대사에서 `expression: 'angry'`. 인물 화면의 표정 버튼에도 자동으로 생깁니다.

**얼굴 창**: 스토리 화면의 얼굴 창은 `face` 이미지를 쓰고, 없으면 스탠딩의 `faceCrop` 위치를 확대해 씁니다. 얼굴이 잘리면 `y`(위아래 %)와 `zoom` 을 조절하세요.

---

## 4. 배경

`src/data/backgrounds.js`

```js
classroom: {
  label: '교실',                          // 장소 이름 (장면에 title 이 없을 때 창 이름)
  image: 'backgrounds/classroom.jpg',
  color: '#3a3a52',                       // 이미지가 없을 때 / 로딩 중 색
  fit: 'cover',                           // 'cover' 꽉 채움 | 'contain' 전체가 보이게
  bgm: 'sounds/school.mp3',               // (선택)
  effects: {},                            // (선택) 바다 연출
},
```

바다 연출은 원하는 것만 켭니다. 기본은 전부 꺼져 있습니다.

```js
effects: { waves: true, rays: true, caustics: true, bubbles: 24, dust: 30, tone: 'deep' }
// tone: 'surface' | 'deep' | 'abyss' | 'dusk' (입자 색감)
```

---

## 5. 스토리: 장면

`src/data/story.js`. 스토리는 **장면**들의 묶음이고, 장면끼리는 id 로 이어집니다.

```js
export const storyStart = 'start';        // 처음 장면

export const initialVariables = {         // 스토리 변수와 처음 값 (이름·개수 자유)
  love: 0,
  metAtNight: false,
};

export const scenes = {
  start: {
    title: '교실',                         // 장면 창 이름 (없으면 배경 label)
    chapter: '1장',                        // 창 이름 오른쪽 작은 글씨
    background: 'classroom',
    theme: 'classic',                      // (선택) 창 색. 9장 참고
    characters: [                          // 시작할 때 서 있는 캐릭터. 생략하면 앞 장면 그대로
      { id: 'hana', position: 'left', expression: 'smile' },
    ],
    bgm: 'sounds/school.mp3',              // (선택) null 이면 정지
    lines: [ /* 대사들 (6장) */ ],

    // 대사가 끝나면 → 아래 중 하나
    choices: [ /* 선택지 */ ],
    // next: 'next_scene',
    // ending: 'auto',
  },
};
```

| 장면 끝 | 동작 |
| --- | --- |
| `choices` | 선택지를 보여 줌 |
| `next: '장면id'` | 그 장면으로 |
| `next: [ ... ]` | 조건 분기 (7장) |
| `ending: '엔딩id'` | 그 엔딩으로 |
| `ending: 'auto'` | `endings.js` 의 조건으로 엔딩을 자동으로 고름 (8장) |
| 셋 다 없음 | 엔딩 목록으로 |

---

## 6. 스토리: 대사와 선택지

### 대사

`text` 외에는 전부 선택입니다.

```js
lines: [
  { text: '나레이션은 speaker 없이.' },
  { speaker: 'hana', text: '안녕.' },
  { speaker: 'hana', expression: 'smile', text: '표정을 바꾸며 말하기.' },
  { speaker: 'hana', name: '???', text: '이름을 숨기기.' },

  { enter: { id: 'jun', position: 'right' }, speaker: 'jun', text: '등장하면서 말하기.' },
  { move: { id: 'hana', position: 'center' }, text: '이동.' },
  { exit: 'jun', text: '퇴장.' },             // 여럿이면 ['jun', 'hana']
  { expressions: { hana: 'angry', jun: 'smile' }, text: '여러 명 표정 한 번에.' },

  { background: 'rooftop', text: '배경 바꾸기.' },
  { theme: 'night', text: '창 색 바꾸기.' },
  { cg: 'illustrations/event01.png', text: '이벤트 그림.' },
  { cg: null, text: '그림 닫기.' },
  { effect: 'shake', text: '화면 흔들기.' },  // 'shake' | 'flash' | 'dark' | 'ripple'
  { sfx: 'sounds/door.mp3', text: '효과음.' },
  { bgm: null, text: '배경음 멈추기.' },
  { add: { love: 1 }, text: '대사에서 변수 바꾸기.' },
]
```

위치: `'far-left' | 'left' | 'center' | 'right' | 'far-right'`

### 선택지

```js
choices: [
  { text: '같이 간다', add: { love: 1 }, next: 'walk' },
  { text: '혼자 간다', set: { alone: true }, next: 'alone' },
  { text: '고백한다', if: (v) => v.love >= 3, ending: 'auto' },  // 조건이 맞을 때만 보임
]
```

| 필드 | 뜻 |
| --- | --- |
| `text` | 버튼 글자 |
| `next` | 갈 장면 (또는 조건 분기 배열) |
| `ending` | 바로 엔딩으로 (`'auto'` 가능) |
| `add` | 숫자 변수 더하기 |
| `set` | 변수 값 정하기 |
| `if` | 보일 조건 |

---

## 7. 변수와 조건 분기

변수는 `story.js` 의 `initialVariables` 에 이름과 처음 값을 적고, 선택지·대사의 `add` / `set` 으로 바꿉니다.

`next` 에 배열을 쓰면 위에서부터 처음 맞는 곳으로 갑니다.

```js
next: [
  { if: (v) => v.love >= 3 && v.metAtNight, scene: 'confession' },
  { if: (v) => v.love <= -2, ending: 'bad' },
  { scene: 'normal' },               // if 가 없으면 '그 외 전부'
],
```

### 상태 창에 변수 보여 주기

`site.js` 의 `story.status`:

```js
status: [
  { label: '호감', var: 'love', type: 'gauge', max: 5 },   // ■■□□□
  { label: '돈', var: 'money', type: 'number' },          // 숫자
  { label: '날씨', var: 'weather', type: 'text' },        // 글자 그대로
  { label: '비밀', var: 'secret', hidden: true },         // 숨김
],
```

비워 두면(`status: []`) 장소 이름만 보입니다.

---

## 8. 엔딩

`src/data/endings.js`. 엔딩은 몇 개든 만들 수 있고, 이름·조건·연출을 전부 직접 정합니다.

```js
export const endings = {
  true_end: {
    code: 'END 1',                          // 번호/이름표
    title: '엔딩 제목',
    subtitle: '',                           // (선택)
    condition: (v) => v.love >= 5,          // 'auto' 일 때 쓰는 조건
    background: 'rooftop',
    theme: 'paper',                         // (선택) 창 색
    characters: [{ id: 'hana', position: 'center' }],
    bgm: '',
    lines: [{ speaker: 'hana', text: '엔딩 대사.' }],   // 비우면 바로 엔딩 카드
    illustration: 'illustrations/true_end.png',         // 엔딩 카드 뒤 그림
    epilogue: `마무리 글.`,
    hidden: false,                          // true 면 보기 전까지 목록에서 자리도 숨김
  },
  normal_end: {
    code: 'END 2',
    title: '엔딩 제목',
    // condition 없음 = 위 조건이 전부 안 맞을 때
    lines: [],
  },
};
```

### 엔딩으로 가는 두 가지 방법

1. **직접 지정**: 장면 끝·선택지·분기에 `ending: 'true_end'`
2. **자동 결정**: `ending: 'auto'` → 엔딩을 **적힌 순서대로** 보면서 `condition` 이 처음 맞는 엔딩으로 갑니다. 그래서 조건이 까다로운 엔딩을 위에, `condition` 없는 엔딩을 맨 아래에 두세요.

본 엔딩은 브라우저에 기록되어 엔딩 목록에서 다시 볼 수 있습니다. 못 본 엔딩은 `???` 로 보입니다 (문구는 `site.js` 의 `endings.locked`).

---

## 9. 창 색 (테마)

`src/data/theme.js`. 화면의 모든 창이 이 색으로 그려집니다.

```
┌──────────────────┐ ← edge (바깥 1px 선)
│▓ 타이틀 바 (bar) │   face 면, hi(밝은 쪽)/lo(어두운 쪽)로 입체
│┌────────────────┐│
││ body / text    ││ ← 창 안쪽
│└────────────────┘│
└──────────────────┘   창 사이 바탕: desk / deskDot
```

| 색 | 쓰이는 곳 |
| --- | --- |
| `desk` `deskDot` | 창 사이 바탕과 점무늬 (같은 색이면 무늬 없음) |
| `edge` | 창 바깥 선, 페이지 전환 막 |
| `hi` `face` `lo` | 테두리·버튼·메뉴 바 (밝은 쪽 / 면 / 어두운 쪽) |
| `bar` `barText` | 타이틀 바, 메뉴 선택 |
| `body` `text` `dim` | 창 안쪽, 글자, 흐린 글자 |
| `select` `selectText` | 고른 선택지 막대 |
| `buttonText` | 버튼 글자 |
| `font` `displayFont` | 글꼴, 큰 글씨 글꼴 |

### 테마 고르기

| 어디 | 방법 |
| --- | --- |
| 사이트 전체 | `defaultTheme: 'classic'` |
| 장면부터 | 장면에 `theme: 'night'` |
| 대사부터 | 대사에 `theme: 'night'` |
| 엔딩 | 엔딩에 `theme: 'night'` |
| 편지 창, 엔딩 카드 | `paperTheme: 'paper'` |
| 보낸 사람별 편지 창 | `memories.js` 의 보낸 사람에 `theme` |

새 테마는 `themes` 에 추가합니다. **바꾸고 싶은 색만** 적으면 나머지는 기본 테마 색을 씁니다.

```js
sakura: { bar: '#c04a7a', desk: '#f2c6d6', deskDot: '#eab5c8', select: '#c04a7a', selectText: '#fff' },
```

한 번만 쓸 색이면 이름 없이 바로 적어도 됩니다: `theme: { bar: '#226633' }`

### 글꼴 바꾸기

기본은 픽셀 글꼴 [Galmuri](https://github.com/quiple/galmuri)입니다. 다른 글꼴을 쓰려면 `index.html` 에 글꼴 링크(또는 `global.css` 에 `@font-face`)를 넣고 테마의 `font` 에 이름을 적습니다.

```js
font: "'Noto Sans KR', sans-serif",
displayFont: "'Nanum Myeongjo', serif",
```

---

## 10. 창 배치

스토리 화면의 배치는 `site.js` 의 `layout`:

```js
layout: {
  side: 'left',                                   // 옆 칸: 'left' | 'right' | 'none'
  sideWidth: 248,                                 // 옆 칸 너비 (px, 게임 창은 1280×800)
  sidePanels: ['status', 'commands', 'portrait'], // 옆 칸 창과 순서. 빼면 사라짐
  textHeight: 212,                                // 대사 창 높이
  namePlate: 'inline',                            // 'inline' 【이름】 | 'bar' 대사 창 타이틀 바에 | 'none'
},
```

예) 얼굴 창만 오른쪽에: `side: 'right', sidePanels: ['portrait']`
예) 장면을 크게, 옆 칸 없이: `side: 'none'`

다른 화면(타이틀, 인물, 엔딩 목록…)의 칸 너비는 `src/styles/pages.css` 의 `grid-template-columns` 숫자를 고칩니다. 창 사이 간격은 `global.css` 의 `--gap`, 게임 창 크기는 `settings.js` 의 `screen` 입니다.

---

## 11. 메뉴와 화면 켜고 끄기

`site.js` 의 `menu`. 줄을 지우면 그 화면이 메뉴 바와 타이틀 메뉴에서 사라집니다. 순서를 바꾸면 메뉴 순서도 바뀝니다.

```js
menu: [
  { page: 'story', label: '이야기', key: 'S' },     // key: Alt + 글자 단축키 (비우면 없음)
  { page: 'characters', label: '인물', key: 'C' },
  { page: 'endings', label: '엔딩', key: 'E' },
  // 편지, 관계 화면이 필요 없으면 그 줄을 지움
],
```

제목·창 이름·버튼 문구도 전부 `site.js` 에 있습니다.

---

## 12. 편지 화면

`src/data/memories.js`. 병을 누르면 편지가 열립니다.

```js
export const bottleAuthors = {
  hana: { label: '하나', character: 'hana', glass: '#ffb3c7', paper: '#fff4f0' },
};

export const bottles = [
  {
    id: 'letter-01',
    author: 'hana',
    title: '편지 제목',
    date: '',                      // (선택)
    content: `내용`,
    image: '',                     // (선택) 편지 속 그림
    bottleImage: '',               // (선택) 병 그림 바꾸기
    position: { x: 30, y: 60 },    // (선택) 생략하면 자동 배치
    size: 1,
  },
];
```

---

## 13. 관계 화면

`src/data/relationship.js`. 비워 둔 항목은 자리째 숨겨집니다.

```js
export const relationship = {
  pair: ['hana', 'jun'],
  title: '관계 이름',
  subtitle: '',
  intro: `소개 글`,
  heroImage: '',
  keywords: ['단어', '단어'],
  thoughts: [
    { from: 'hana', to: 'jun', text: '하나가 보는 준' },
    { from: 'jun', to: 'hana', text: '준이 보는 하나' },
  ],
  episodes: [
    { title: '일화 제목', illustration: '', text: `본문`, dialogue: [{ speaker: 'hana', text: '대사' }] },
  ],
};
```

---

## 14. 연출 속도와 효과

`src/data/settings.js`

```js
typing: { charsPerSecond: 38, punctuationPause: 160 },  // 0 이면 한 번에 표시
auto: { baseDelay: 1200, perCharDelay: 35 },            // 자동 진행 대기
skip: { interval: 70 },                                 // 빨리감기 간격
transition: {
  pageCurtain: 700,      // 페이지 전환 (ms)
  backgroundFade: 1.4,   // 배경 전환 (초)
  characterEnter: 0.7,   // 등장/퇴장 (초)
  expressionFade: 0.35,  // 표정 전환 (초)
  cgFade: 1.0,           // CG (초)
},
reducedMotion: 'auto',   // 'auto'(OS 설정 따름) | true | false
```

반복 애니메이션(파도, 흔들림 주기)은 `src/styles/animation.css` 맨 위 `:root` 변수입니다.

---

## 15. 사운드

`src/assets/sounds/` 에 넣고 경로를 적습니다.

- 배경음: 장면·대사·엔딩의 `bgm` (`null` = 정지). 지정이 없으면 배경의 `bgm`. 타이틀은 타이틀 배경의 `bgm`.
- 효과음: 대사의 `sfx` / 타이핑 소리: 캐릭터의 `voiceBlip`
- 브라우저 정책상 한 번 클릭한 뒤부터 소리가 납니다. 메뉴 바 오른쪽 버튼으로 끌 수 있습니다.

---

## 16. 배포

`npm run build` 로 만든 `dist` 폴더를 어디에 올려도 됩니다 (`vite.config.js` 의 `base: './'`). 주소가 `#/characters` 같은 해시 방식이라 서버 설정이 필요 없습니다.

같은 사이트에 이 틀을 여러 개 올리면 `settings.js` 의 `storageKey` 를 서로 다르게 바꾸세요 (엔딩 기록이 섞이지 않게).

**새 화면 추가 (개발자용)**: `src/pages/` 에 컴포넌트 → `src/pages/index.js` 에 등록 → `site.js` 의 `menu` 에 추가.

---

## 17. 문제가 생겼을 때

- **화면이 하얗다 / 안 바뀐다** → 터미널에 빨간 에러가 있는지 보세요. 쉼표(`,`)나 괄호가 빠지면 에러가 납니다.
- **이미지가 실루엣으로 나온다** → 경로 오타입니다. `F12` → Console 에 `[asset]` 경고와 정확한 경로가 나옵니다.
- **장면·엔딩이 이어지지 않는다** → Console 의 `[데이터 검사]` 를 펼치면 없는 장면/캐릭터/배경/엔딩/테마 id 를 알려 줍니다.
- **`ending: 'auto'` 인데 엔딩 없이 끝난다** → 맞는 조건이 하나도 없는 것입니다. `condition` 없는 엔딩을 맨 아래에 하나 두세요.
- **선택지가 안 보인다** → `if` 조건이 맞지 않는 것입니다. 모든 선택지가 숨겨지면 `next`/`ending` 으로 넘어갑니다.
- **본 엔딩 기록 지우기** → 엔딩 목록 화면의 "기록 지우기".

---

React 19 · Vite · Framer Motion. 글꼴 Galmuri (SIL Open Font License 1.1, `src/assets/fonts/OFL-Galmuri.md`)
