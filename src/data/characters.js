/*
 * ==================================================================
 *  characters.js — 캐릭터
 * ==================================================================
 *  이야기에 나오는 사람을 여기 적습니다. 몇 명이든 추가할 수 있고,
 *  인물 화면에는 여기 적힌 순서대로 나옵니다.
 *
 *  캐릭터마다 맨 앞의 이름표(아래 예시의 char1, char2)가 있습니다.
 *   - 이 이름표는 영어 소문자와 숫자로만 짓습니다. (예: hana, jun, cat2)
 *   - 화면에는 보이지 않고, 다른 파일에서 이 캐릭터를 부를 때 씁니다.
 *     예) story.js 에서 speaker: 'hana' → 하나가 말하는 대사
 *   - 화면에 보이는 이름은 name 에 적습니다.
 *
 *  새 캐릭터를 추가하는 법
 *   1) 아래 char2: { ... }, 덩어리를 통째로 복사해서 바로 밑에 붙여 넣습니다.
 *   2) 맨 앞 이름표 char2 를 새 이름표로 바꿉니다. (겹치면 안 됩니다)
 *   3) name 과 그림 경로를 바꿉니다.
 *   덩어리를 지울 때는 끝의 }, 까지 함께 지우세요.
 *
 *  그림 넣는 법
 *   - 그림 파일을 src/assets/characters/ 폴더 안에 넣습니다. (캐릭터마다 폴더를 하나씩 만들면 편합니다)
 *   - 여기에는 'characters/' 부터 경로를 적습니다.
 *     예) 파일이 src/assets/characters/hana/smile.png 에 있으면 → 'characters/hana/smile.png'
 *   - 그림이 없거나 경로가 틀려도 화면은 깨지지 않고, 그 자리에 단색 사람 모양이 나옵니다.
 * ==================================================================
 */

export const characters = {
  // 윤서오 (플레이어가 보는 시점의 주인공)
  char1: {
    name: '서오', // 대사 창과 목록에 보이는 이름
    fullName: '윤서오', // 인물 화면에 크게 보일 전체 이름
    subName: 'Yoon Seo-oh', // 큰 이름 아래 작은 글씨
    color: '#c94f78', // 이름 글자 색 (밝은 대사 창과 어두운 대사 창 둘 다에서 읽히는 중간 밝기)

    // 표정별 서 있는 그림. 왼쪽이 표정 이름(마음대로), 오른쪽이 그림 경로입니다.
    // 표정을 늘리려면 한 줄씩 더 적습니다.  예) smile: 'characters/char1/smile.png',
    standing: {
      default: '', // 예) 'characters/char1/default.png'
    },
    defaultExpression: 'default', // 따로 정하지 않았을 때 쓸 표정 이름

    // 대사할 때 옆 칸 얼굴 창에 나오는 그림
    //  face     : 얼굴만 따로 그린 그림이 있으면 표정 이름별로 적습니다. 예) { default: 'characters/char1/face.png' }
    //  faceCrop : face 가 비어 있으면 서 있는 그림의 얼굴 부분을 확대해서 보여 줍니다.
    //             얼굴이 잘려 보이면 y(위아래 위치, 0 = 맨 위)와 zoom(확대 배율)을 바꿔 보세요
    face: {},
    faceCrop: { x: 50, y: 22, zoom: 1.8 },

    scale: 1, // 서 있는 그림 크기 배율. 1 이 기본, 덩치가 크면 1.2 ~ 1.4
    offsetY: 0, // 그림을 아래로 내리는 정도 (숫자가 클수록 아래로)
    float: false, // true 로 바꾸면 물속에 떠 있듯 천천히 위아래로 흔들립니다

    // 인물 화면에 나오는 소개. 비워 둔 항목은 화면에 안 나옵니다
    profile: {
      quote: '됐어. 내가 할게.', // 대표 대사 한 줄
      description: `말은 틱틱대지만, 서운했던 건 날짜까지 다 기억해 두는 사람.
도해를 만난 지 3년. 아직도 먼저 안기는 쪽은 언제나 서오다.`,
      fields: [
        { label: '나이', value: '25' },
        { label: '만난 지', value: '3년' },
      ],
      tags: ['틱틱댐', '다 기억함', '먼저 안기는 쪽'],
      relation: [{ target: 'char2', text: '3년째 연인. 아직도 엄청 좋아한다. 그래서 더 서운하다.' }],
    },
  },

  // 민도해
  char2: {
    name: '도해',
    fullName: '민도해',
    subName: 'Min Do-hae',
    color: '#4f86ad',
    standing: {
      default: '',
    },
    defaultExpression: 'default',
    face: {},
    faceCrop: { x: 50, y: 22, zoom: 1.8 },
    scale: 1.1,
    offsetY: 0,
    float: false,
    profile: {
      quote: '으응, 서오가 정해애.',
      description: `말끝을 길게 늘이는, 누구에게나 다정한 사람.
다정한 건 3년 전과 똑같다. 다만 이제는, 먼저 다가가지 않는다.`,
      fields: [
        { label: '나이', value: '32' },
        { label: '만난 지', value: '3년' },
      ],
      tags: ['다정함', '말끝을 늘임', '받아 주는 쪽'],
      relation: [{ target: 'char1', text: '3년째 연인. 편해진 만큼, 조금씩 소홀해졌다.' }],
    },
  },
};

/*
 *  (넣고 싶을 때만 쓰는 항목)
 *   voiceBlip: 'sounds/blip.mp3',     대사 글자가 찍힐 때 나는 짧은 소리
 *   profile 안에 image: '그림 경로',   인물 화면에만 쓸 다른 그림
 *  쓰고 싶으면 캐릭터 덩어리 안에 한 줄 추가하세요.
 */
