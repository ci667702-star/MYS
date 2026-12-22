# 비주얼 노벨 틀

이 저장소는 옛날 PC 비주얼 노벨 화면의 빈 틀입니다. 이야기, 캐릭터, 엔딩, 창 색, 창 배치는 사용자가 `src/data` 의 파일에 직접 적어서 정합니다. 틀에는 정해진 줄거리나 엔딩이 없습니다.

들어 있는 예시 데이터는 동작을 확인하기 위한 것이며, 캐릭터 2명과 장면 2개, 엔딩 2개로 되어 있습니다. 사용자는 이 예시를 지우고 자기 내용을 쓰면 됩니다.

## 목차

1. [실행](#1-실행)
2. [고칠 파일](#2-고칠-파일)
3. [캐릭터](#3-캐릭터)
4. [배경](#4-배경)
5. [장면](#5-장면)
6. [대사와 선택지](#6-대사와-선택지)
7. [변수와 조건 분기](#7-변수와-조건-분기)
8. [엔딩](#8-엔딩)
9. [창 색](#9-창-색)
10. [창 배치](#10-창-배치)
11. [메뉴](#11-메뉴)
12. [편지 화면](#12-편지-화면)
13. [관계 화면](#13-관계-화면)
14. [연출 속도](#14-연출-속도)
15. [소리](#15-소리)
16. [배포](#16-배포)
17. [문제 해결](#17-문제-해결)

---

## 1. 실행

실행하려면 [Node.js](https://nodejs.org) 20 이상이 있어야 합니다. 처음 한 번 `npm install` 로 패키지를 설치한 뒤 `npm run dev` 로 개발 서버를 켜고, 터미널에 나오는 주소(보통 `http://localhost:5173`)를 브라우저로 엽니다.

```bash
npm install
npm run dev
```

개발 서버가 켜져 있으면 `src/data` 의 파일을 저장할 때마다 브라우저에 바로 반영됩니다.

배포용 파일은 `npm run build` 로 `dist` 폴더에 만들고, `npm run preview` 로 미리 봅니다.

```bash
npm run build
npm run preview
```

`npm run dev` 로 띄운 화면에서는 비어 있는 칸에 채울 파일과 항목이 작게 표시됩니다. 예를 들어 배경 이미지가 비어 있으면 장면 창 구석에 `backgrounds.js › sea › image` 가 보입니다. 이 안내는 `npm run build` 로 만든 배포본에는 나오지 않습니다.

### 조작

| 조작 | 동작 |
| --- | --- |
| 클릭, `Space`, `Enter` | 글자가 찍히는 중이면 문장을 한 번에 보여 주고, 다 찍혔으면 다음 대사로 넘어갑니다 |
| 마우스, `↑` `↓` 와 `Enter`, 숫자 `1`~`9` | 선택지를 고릅니다. 실수로 고르지 않도록 `Space` 로는 고를 수 없습니다 |
| 마우스 휠 위로, `L` | 대사 기록을 엽니다 |
| `A` | 자동 진행을 켜고 끕니다 |
| `S` | 빨리감기를 켜고 끕니다. 선택지가 나오면 멈춥니다 |
| `Alt` 와 메뉴 글자 | 메뉴로 이동합니다 (예: `Alt+C` 인물) |
| `Esc` | 대사 기록과 편지를 닫습니다 |

---

## 2. 고칠 파일

내용과 모양은 모두 `src/data` 의 파일에서 바꾸므로, 사용자가 코드를 고칠 필요는 없습니다.

| 파일 | 정하는 것 |
| --- | --- |
| `site.js` | 제목, 메뉴, 버튼과 창 이름, 창 배치, 상태 창에 보일 변수 |
| `theme.js` | 창 색과 글꼴 |
| `characters.js` | 캐릭터의 이름, 색, 표정 이미지, 소개 |
| `backgrounds.js` | 배경 |
| `story.js` | 장면, 대사, 선택지, 변수, 분기 |
| `endings.js` | 엔딩의 개수, 이름, 조건, 연출 |
| `memories.js` | 편지 화면 |
| `relationship.js` | 관계 화면 |
| `settings.js` | 글자 찍히는 속도, 전환 시간 같은 연출 숫자 |

이미지와 소리 파일은 `src/assets` 에 넣고, 데이터 파일에는 `src/assets/` 뒤의 경로만 적습니다.

```
파일 위치:  src/assets/characters/char1/smile.png
데이터에:   'characters/char1/smile.png'
```

- 이미지는 `png jpg jpeg gif webp avif svg`, 소리는 `mp3 ogg wav m4a` 를 쓸 수 있습니다.
- 경로는 대소문자까지 파일 이름과 같아야 하며, `https://` 로 시작하는 주소도 쓸 수 있습니다.
- 파일이 없거나 경로가 틀리면 캐릭터는 실루엣으로, 배경은 `color` 에 적은 색으로 대신 그려지므로 화면이 깨지지 않습니다.

<details>
<summary>폴더 구조</summary>

```
src/
├── assets/            이미지, 소리, 글꼴
├── data/              내용과 모양 (사용자가 고치는 곳)
├── components/
│   ├── common/          Panel(창), FloatWindow(끌어서 옮기는 창), GameWindow(1280×800 게임 창), MenuBar, SafeImage, DevNote, PageCurtain
│   ├── dialogue/        VisualNovelPlayer(스토리 화면 조립), TextWindow(대사·선택지), StatusPanel, BacklogPanel, CGLayer
│   ├── character/       Stage(무대), CharacterStanding, Portrait(얼굴 창), CharacterPlaceholder
│   ├── memories/        편지 병, 편지 창
│   ├── relationship/    DesktopPets(관계 화면의 펫)
│   └── effects/         SceneBackground, 바다 연출(파도·빛줄기·물빛·입자), 화면 효과
├── hooks/             useStoryEngine(진행 엔진), useTransition(페이지 이동), useTypewriter
├── pages/             화면과 등록표 index.js
├── utils/             assets(경로를 주소로), theme(테마를 CSS 변수로), audio, storage(엔딩 기록), validateData
└── styles/            global(창·버튼·목록), visual-novel(스토리 화면), pages(다른 화면), animation
```

</details>

---

## 3. 캐릭터

캐릭터는 `src/data/characters.js` 에 적습니다. 객체의 key 가 캐릭터 id 이고, 스토리에서는 `speaker: 'char1'` 처럼 이 id 로 캐릭터를 부릅니다. 캐릭터 수에는 제한이 없으며, 인물 화면에는 적힌 순서대로 나옵니다.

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

표정을 더하려면 이미지를 넣고 `standing` 에 한 줄을 추가한 뒤, 대사에 `expression: 'angry'` 처럼 적습니다. 추가한 표정은 인물 화면의 표정 버튼에도 생깁니다.

스토리 화면의 얼굴 창은 `face` 에 이미지가 있으면 그 이미지를 쓰고, 없으면 스탠딩 이미지에서 `faceCrop` 위치를 확대해 씁니다. 얼굴이 잘리면 `y`(위아래 위치, %)와 `zoom`(확대 배율)을 조절합니다.

---

## 4. 배경

배경은 `src/data/backgrounds.js` 에 적습니다.

```js
classroom: {
  label: '교실',                          // 장소 이름 (장면에 title 이 없을 때 창 이름)
  image: 'backgrounds/classroom.jpg',
  color: '#3a3a52',                       // 이미지가 없을 때와 불러오는 동안의 색
  fit: 'cover',                           // 'cover' 꽉 채움 | 'contain' 전체가 보이게
  bgm: 'sounds/school.mp3',               // (선택)
  effects: {},                            // (선택) 바다 연출
},
```

바다 연출은 기본으로 모두 꺼져 있고, 사용자가 `effects` 에 원하는 것만 적어서 켭니다. `tone` 은 입자의 색감을 `'surface'`, `'deep'`, `'abyss'`, `'dusk'` 중에서 고릅니다.

```js
effects: { waves: true, rays: true, caustics: true, bubbles: 24, dust: 30, tone: 'deep' }
```

---

## 5. 장면

스토리는 `src/data/story.js` 에 적습니다. 스토리는 장면의 묶음이며, 장면끼리는 id 로 이어집니다.

```js
export const storyStart = 'start';        // 처음 장면

export const initialVariables = {         // 스토리 변수와 처음 값 (이름과 개수는 자유)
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

    // 대사가 끝나면 아래 중 하나로 이어짐
    choices: [ /* 선택지 */ ],
    // next: 'next_scene',
    // ending: 'auto',
  },
};
```

장면의 대사가 끝나면 아래 표에 따라 다음으로 넘어갑니다.

| 장면 끝에 적은 것 | 다음 동작 |
| --- | --- |
| `choices` | 선택지를 보여 줍니다 |
| `next: '장면id'` | 그 장면으로 갑니다 |
| `next: [ ... ]` | 조건에 맞는 곳으로 갑니다 (7장) |
| `ending: '엔딩id'` | 그 엔딩으로 갑니다 |
| `ending: 'auto'` | `endings.js` 에 적은 조건으로 엔딩을 고릅니다 (8장) |
| 셋 다 없음 | 엔딩 목록 화면으로 갑니다 |

---

## 6. 대사와 선택지

### 대사

대사에는 `text` 만 꼭 적고, 나머지 항목은 필요할 때만 적습니다.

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

캐릭터 위치는 `'far-left'`, `'left'`, `'center'`, `'right'`, `'far-right'` 중에서 고릅니다. `cg` 는 화면을 덮는 이벤트 그림(CG, computer graphics)이고, `null` 로 닫습니다.

### 선택지

```js
choices: [
  { text: '같이 간다', add: { love: 1 }, next: 'walk' },
  { text: '혼자 간다', set: { alone: true }, next: 'alone' },
  { text: '고백한다', if: (v) => v.love >= 3, ending: 'auto' },  // 조건이 맞을 때만 보임
]
```

| 항목 | 뜻 |
| --- | --- |
| `text` | 버튼에 보이는 글자 |
| `next` | 고르면 갈 장면, 또는 조건 분기 배열 |
| `ending` | 고르면 바로 갈 엔딩 (`'auto'` 도 됩니다) |
| `add` | 숫자 변수에 더할 값 |
| `set` | 변수에 정할 값 |
| `if` | 선택지가 보일 조건 |

`if` 조건이 맞지 않는 선택지는 화면에 나오지 않습니다. 모든 선택지가 숨겨지면 스토리는 장면의 `next` 나 `ending` 으로 넘어갑니다.

---

## 7. 변수와 조건 분기

변수의 이름과 처음 값은 `story.js` 의 `initialVariables` 에 적고, 값은 선택지와 대사의 `add`, `set` 으로 바꿉니다.

`next` 에 배열을 적으면 스토리는 위에서부터 조건을 보고 처음 맞는 곳으로 갑니다. `if` 가 없는 줄은 앞의 조건이 모두 맞지 않을 때 갈 곳입니다.

```js
next: [
  { if: (v) => v.love >= 3 && v.metAtNight, scene: 'confession' },
  { if: (v) => v.love <= -2, ending: 'bad' },
  { scene: 'normal' },
],
```

### 상태 창에 변수 보여 주기

상태 창에 보일 변수는 `site.js` 의 `story.status` 에 적습니다.

```js
status: [
  { label: '호감', var: 'love', type: 'gauge', max: 5 },   // ■■□□□
  { label: '돈', var: 'money', type: 'number' },          // 숫자
  { label: '날씨', var: 'weather', type: 'text' },        // 글자 그대로
  { label: '비밀', var: 'secret', hidden: true },         // 숨김
],
```

`status: []` 처럼 비워 두면 상태 창에는 장소 이름만 나옵니다.

---

## 8. 엔딩

엔딩은 `src/data/endings.js` 에 적습니다. 사용자는 엔딩의 개수, 이름, 조건, 연출을 모두 직접 정합니다.

```js
export const endings = {
  true_end: {
    code: 'END 1',                          // 번호나 이름표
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
    // condition 이 없으므로 위의 조건이 모두 맞지 않을 때 이 엔딩으로 감
    lines: [],
  },
};
```

엔딩으로 보내는 방법은 두 가지입니다.

1. 장면 끝, 선택지, 조건 분기에 `ending: 'true_end'` 처럼 엔딩 id 를 적으면 그 엔딩으로 갑니다.
2. `ending: 'auto'` 를 적으면 스토리는 엔딩을 적힌 순서대로 보면서 `condition` 이 처음 맞는 엔딩으로 갑니다. 따라서 조건이 까다로운 엔딩을 위에 두고, `condition` 이 없는 엔딩을 맨 아래에 두어야 합니다.

브라우저는 플레이어가 본 엔딩을 기록해 두고, 엔딩 목록 화면에서 다시 볼 수 있게 합니다. 아직 보지 않은 엔딩은 `site.js` 의 `endings.locked` 에 적은 글자(기본값 `???`)로 가려집니다.

---

## 9. 창 색

창 색과 글꼴은 `src/data/theme.js` 에 적고, 화면의 모든 창이 이 색으로 그려집니다.

```
┌──────────────────┐ ← edge (바깥 1px 선)
│▓ 타이틀 바 (bar) │   face 면, hi(밝은 쪽)와 lo(어두운 쪽)로 입체
│┌────────────────┐│
││ body / text    ││ ← 창 안쪽
│└────────────────┘│
└──────────────────┘   창 사이 바탕: desk / deskDot
```

| 색 | 쓰이는 곳 |
| --- | --- |
| `desk`, `deskDot` | 창 사이 바탕과 바둑판무늬 (두 색이 같으면 무늬가 없음) |
| `edge` | 창 바깥 선, 페이지 전환 막 |
| `hi`, `face`, `lo` | 테두리, 버튼, 메뉴 바의 밝은 쪽, 면, 어두운 쪽 |
| `bar`, `barText` | 타이틀 바, 메뉴 바에서 고른 항목 |
| `body`, `text`, `dim` | 창 안쪽, 글자, 흐린 글자 |
| `select`, `selectText` | 고른 선택지 막대 |
| `buttonText` | 버튼 글자 |
| `font`, `displayFont` | 글꼴, 제목처럼 큰 글씨의 글꼴 |

### 테마 고르기

| 적용 범위 | 적는 곳 |
| --- | --- |
| 사이트 전체 | `theme.js` 의 `defaultTheme: 'classic'` |
| 어떤 장면부터 | 장면의 `theme: 'night'` |
| 어떤 대사부터 | 대사의 `theme: 'night'` |
| 엔딩 | 엔딩의 `theme: 'night'` |
| 편지 창과 엔딩 카드 | `theme.js` 의 `paperTheme: 'paper'` |
| 보낸 사람별 편지 창 | `memories.js` 의 보낸 사람 `theme` |

새 테마는 `themes` 에 추가하며, 바꾸고 싶은 색만 적으면 나머지 색은 기본 테마의 색을 씁니다.

```js
sakura: { bar: '#c04a7a', desk: '#f2c6d6', deskDot: '#eab5c8', select: '#c04a7a', selectText: '#fff' },
```

한 곳에서만 쓸 색은 이름을 붙이지 않고 `theme: { bar: '#226633' }` 처럼 바로 적어도 됩니다.

### 글꼴 바꾸기

기본 글꼴은 픽셀 글꼴 [Galmuri](https://github.com/quiple/galmuri)입니다. 다른 글꼴을 쓰려면 `index.html` 에 글꼴 링크를 넣거나 `global.css` 에 `@font-face` 를 적은 뒤, 테마의 `font` 에 그 글꼴 이름을 적습니다.

```js
font: "'Noto Sans KR', sans-serif",
displayFont: "'Nanum Myeongjo', serif",
```

---

## 10. 창 배치

스토리 화면의 창 배치는 `site.js` 의 `layout` 에 적습니다. 숫자의 단위는 px 이며, 게임 창 전체는 1280×800 입니다.

```js
layout: {
  side: 'none',                                   // 옆 칸: 'left' | 'right' | 'none'
  sideWidth: 248,                                 // 옆 칸 너비
  sidePanels: ['status', 'commands', 'portrait'], // 옆 칸 창과 순서. 빼면 사라짐
  text: 'float',                                  // 대사 창: 'float' 장면 위에 띄움 | 'below' 장면 아래에 따로
  textHeight: 210,                                // 대사 창 높이
  textStyle: 'clear',                             // 'clear' 띠 없이 아래를 꽉 채운 반투명 창 | 'window' 이름 띠가 있는 창
  namePlate: 'above',                             // 'above' 대사 위 줄에 캐릭터 색으로 | 'inline' 【이름】 | 'bar' 대사 창 타이틀 바에 | 'none'
  statusFloat: true,                              // 옆 칸이 없을 때 상태 상자를 장면 왼쪽 위에 띄움
},
```

기본 배치는 장면 그림이 메뉴 줄 아래를 테두리·빈틈 없이 꽉 채우고, 대사 창이 그 위 아래쪽에 떠 있는 모양입니다. 이때는 장면 창의 장소 이름 띠도 나오지 않습니다.

- 옆 칸에 `'commands'` 가 없으면 기록·자동·빨리감기 버튼은 대사 창 맨 위 띠 오른쪽에 작은 글자로 나옵니다.
- 예전처럼 왼쪽에 상태·명령·얼굴 창을 두려면 `side: 'left', text: 'below'` 로 적습니다.
- 얼굴 창만 오른쪽에 두려면 `side: 'right', sidePanels: ['portrait']` 로 적습니다.
- 모든 화면 뒤에 깔 그림은 `site.js` 의 `pageBackground` 에 배경 이름으로 적습니다. 창은 반투명 상자 모양이고, 예전의 입체 창으로 돌리려면 `src/main.jsx` 에서 `skin.css` 줄을 지웁니다.
- 대사 창이 장면 창 테두리에서 떨어진 거리는 `visual-novel.css` 의 `.vn--text-float .vn-text` 의 `margin` 에서 바꿉니다.

다른 화면의 칸 너비는 `src/styles/pages.css` 의 `grid-template-columns` 숫자로 정합니다. 창 사이 간격은 `global.css` 의 `--gap`, 게임 창 크기는 `settings.js` 의 `screen` 에서 정합니다.

---

## 11. 메뉴

메뉴는 `site.js` 의 `menu` 에 적습니다. 줄을 지우면 그 화면이 메뉴 바와 타이틀 메뉴에서 사라지고, 줄 순서를 바꾸면 메뉴 순서도 바뀝니다. `key` 에 적은 글자는 `Alt` 단축키가 되며, 비워 두면 단축키가 없습니다.

```js
menu: [
  { page: 'story', label: '이야기', key: 'S' },
  { page: 'characters', label: '인물', key: 'C' },
  { page: 'endings', label: '엔딩', key: 'E' },
],
```

제목, 창 이름, 버튼 문구도 모두 `site.js` 에 있습니다.

---

## 12. 편지 화면

편지 화면은 `src/data/memories.js` 에 적습니다. 플레이어가 병을 누르면 편지가 열립니다.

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

관계 화면은 바탕화면처럼 생겼습니다. 두 캐릭터가 데스크톱 펫처럼 돌아다니고, 소개·생각·일화는 끌어서 옮길 수 있는 창에 나옵니다. 내용은 `src/data/relationship.js` 에 적으며, 비워 둔 글은 화면에서 자리째 숨겨집니다.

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

  pets: {
    hana: { image: 'characters/hana/pet.png', size: 120, speed: 40, start: { x: 35, y: 82 }, lines: ['안녕', '배고파'] },
    jun: { image: '', size: 130, speed: 30, start: { x: 62, y: 86 }, lines: ['…'] },
  },
  meet: [
    [{ speaker: 'hana', text: '어, 준이다' }, { speaker: 'jun', text: '또 만났네' }],
  ],
  windows: [
    { id: 'about', x: 28, y: 28, w: 320, h: 300 },
    { id: 'thoughts', x: 380, y: 28, w: 460, h: 190 },
    { id: 'episodes', x: 872, y: 28, w: 380, h: 440 },
  ],
  movableWindows: true,
};
```

**펫 (`pets`)**

| 항목 | 뜻 |
| --- | --- |
| `image` | 펫 그림 경로. 배경이 투명한 작은 전신 png 가 좋습니다. 비우면 사람 모양으로 나옵니다 |
| `size` | 펫 키 (화면 점 단위) |
| `speed` | 1초에 걷는 거리. `0` 이면 제자리에 서 있습니다 |
| `start` | 처음 자리. 왼쪽 위 `0`, 오른쪽 아래 `100` |
| `flip` | 그림이 왼쪽을 보고 있으면 `true` |
| `lines` | 펫을 눌렀을 때 하는 말. 여러 개면 하나를 골라 말합니다 |

- 펫은 걷다가 멈추기를 되풀이하고, 마우스로 집어서 옮길 수 있습니다.
- 두 펫이 가까이 붙으면 마주 보고 `meet` 의 대화 한 묶음을 한 줄씩 말풍선으로 주고받습니다. `meet: []` 로 비우면 그냥 지나갑니다.
- `settings.js` 의 `reducedMotion` 을 `true` 로 하면 펫이 걷지 않고 제자리에 서 있습니다.

**창 (`windows`)**

- `id` 는 `'about'` 소개, `'thoughts'` 서로의 생각, `'episodes'` 일화 중 하나입니다. 줄을 지우면 그 창이 사라집니다.
- `x`, `y` 는 창 왼쪽 위 모서리 자리, `w`, `h` 는 너비와 높이입니다. 메뉴 줄 아래 바탕화면은 가로 1280, 세로 약 780 입니다.
- `movableWindows: true` 면 창 맨 위 띠를 끌어서 옮길 수 있고, 옮긴 자리는 브라우저가 기억합니다. 오른쪽 아래 `창 자리 되돌리기` 버튼을 누르면 처음 자리로 돌아갑니다.
- `movableWindows: false` 면 창이 `windows` 에 적은 자리에 고정됩니다.

창 이름과 버튼 글자는 `site.js` 의 `relationship` 에서 바꿉니다.

---

## 14. 연출 속도

연출 숫자는 `src/data/settings.js` 에 있습니다.

```js
typing: { charsPerSecond: 38, punctuationPause: 160 },  // 0 이면 한 번에 표시
auto: { baseDelay: 1200, perCharDelay: 35 },            // 자동 진행 대기
skip: { interval: 70 },                                 // 빨리감기 간격
transition: {
  pageCurtain: 700,      // 페이지 전환 (ms)
  backgroundFade: 1.4,   // 배경 전환 (초)
  characterEnter: 0.7,   // 등장과 퇴장 (초)
  expressionFade: 0.35,  // 표정 전환 (초)
  cgFade: 1.0,           // 이벤트 그림 (초)
},
reducedMotion: 'auto',   // 'auto'(운영체제 설정을 따름) | true | false
```

`ms` 는 밀리초이며, 1000 이 1초입니다. 파도나 흔들림처럼 반복되는 애니메이션의 주기는 `src/styles/animation.css` 맨 위 `:root` 변수에서 정합니다.

---

## 15. 소리

소리 파일은 `src/assets/sounds/` 에 넣고 경로를 적습니다.

- 배경음은 장면, 대사, 엔딩의 `bgm` 에 적고, `null` 로 멈춥니다. 이 세 곳에 지정이 없으면 그때 배경의 `bgm` 이 나오고, 타이틀 화면은 타이틀 배경의 `bgm` 을 씁니다.
- 효과음은 대사의 `sfx` 에, 글자가 찍힐 때 나는 소리는 캐릭터의 `voiceBlip` 에 적습니다.
- 브라우저 정책 때문에 소리는 플레이어가 화면을 한 번 클릭한 뒤부터 납니다. 플레이어는 메뉴 바 오른쪽 버튼으로 소리를 끌 수 있습니다.

---

## 16. 배포

`npm run build` 로 만든 `dist` 폴더는 어느 주소 아래에 올려도 동작합니다. `vite.config.js` 에 `base: './'` 가 적혀 있고, 페이지 주소가 `#/characters` 같은 해시 방식이라 서버 설정이 필요 없기 때문입니다.

**GitHub Pages 로 올리기**

1. 저장소 Settings → Pages → Build and deployment → Source 를 `GitHub Actions` 로 바꿉니다.
2. `main` 에 올리면 `.github/workflows/deploy.yml` 이 사이트를 만들어 올립니다. 진행 상황은 Actions 탭에서 봅니다.
3. 주소는 `https://아이디.github.io/저장소이름/` 입니다.

한 사이트에 이 틀을 여러 개 올리면 엔딩 기록이 섞이므로, 틀마다 `settings.js` 의 `storageKey` 를 다르게 적어야 합니다.

새 화면을 추가하려면 개발자가 `src/pages/` 에 컴포넌트를 만들고 `src/pages/index.js` 에 등록한 뒤, `site.js` 의 `menu` 에 줄을 추가합니다.

---

## 17. 문제 해결

| 증상 | 확인할 것 |
| --- | --- |
| 화면이 하얗거나 바뀌지 않습니다 | 터미널에 빨간 에러가 있는지 봅니다. 쉼표(`,`)나 괄호가 빠지면 에러가 납니다 |
| 이미지가 실루엣으로 나옵니다 | 경로에 오타가 있습니다. 브라우저에서 `F12` 를 눌러 Console 의 `[asset]` 경고에서 경로를 확인합니다 |
| 장면이나 엔딩이 이어지지 않습니다 | Console 의 `[데이터 검사]` 를 펼치면 없는 장면, 캐릭터, 배경, 엔딩, 테마 id 가 나옵니다 |
| `ending: 'auto'` 인데 엔딩 없이 끝납니다 | 맞는 조건이 하나도 없는 경우입니다. `condition` 이 없는 엔딩을 맨 아래에 하나 둡니다 |
| 선택지가 보이지 않습니다 | 그 선택지의 `if` 조건이 맞지 않는 경우입니다 |
| 본 엔딩 기록을 지우고 싶습니다 | 엔딩 목록 화면의 "기록 지우기" 버튼을 누릅니다 |

---

이 틀은 React 19, Vite, Framer Motion 으로 만들었습니다. 글꼴 Galmuri 는 SIL Open Font License 1.1 을 따르며, 라이선스 전문은 `src/assets/fonts/OFL-Galmuri.md` 에 있습니다.
