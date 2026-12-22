/*
 * ==================================================================
 *  backgrounds.js — 배경
 * ==================================================================
 *  장면 뒤에 깔리는 배경 그림을 여기 적습니다.
 *
 *  배경마다 맨 앞에 이름표(아래 예시의 sea, deep)가 있습니다.
 *   - 영어 소문자, 숫자, _ 로만 짓습니다. (예: classroom, rooftop_night)
 *   - 다른 파일에서 이 배경을 부를 때 씁니다.  예) story.js 에서 background: 'classroom'
 *
 *  새 배경을 추가하는 법
 *   1) deep: { ... }, 덩어리를 복사해서 아래에 붙여 넣고 이름표를 바꿉니다.
 *   2) 그림 파일을 src/assets/backgrounds/ 에 넣고, image 에 'backgrounds/파일이름' 을 적습니다.
 *
 *  그림을 아직 안 넣었으면 color 에 적은 색이 깔립니다.
 *  작업 중(npm run dev)일 때만 장면 왼쪽 위에 "그림이 비어 있다"는 작은 안내가 보이고,
 *  완성본(npm run build)에는 안 보입니다.
 * ==================================================================
 */

export const backgrounds = {
  sea: {
    label: '바다', // 장소 이름. 장면 창 위쪽 띠와 상태 창에 나옵니다
    image: '', // 그림 경로. 예) 'backgrounds/sea.jpg'
    color: '#aeb8dc', // 그림이 없을 때, 그리고 그림을 불러오는 동안 깔리는 색
    effects: {}, // 물속 효과 (아래 underwater_fx 예시 참고). 비워 두면 효과 없음
  },

  deep: {
    label: '심해',
    image: '',
    color: '#3d3658',
    effects: {},
  },

  // ───── 서오·도해 이야기의 장소 (그림이 없어서 색으로 분위기만 냅니다. image 에 그림 경로를 넣으면 그림이 나옵니다) ─────
  dohae_home: {
    label: '도해네 거실',
    image: '',
    color: 'linear-gradient(#ecdcd2, #b9a2b8)', // 해 질 무렵의 따뜻한 방
    effects: {},
  },
  seoh_room: {
    label: '서오의 방',
    image: '',
    color: 'linear-gradient(#2c2846, #4a3f66)', // 불 끈 밤의 방
    effects: {},
  },
  date_street: {
    label: '주말의 거리',
    image: '',
    color: 'linear-gradient(#f4dccb, #c9b6dc)', // 겨울 오후 햇빛
    effects: {},
  },
  restaurant: {
    label: '기념일 레스토랑',
    image: '',
    color: 'linear-gradient(#6a4456, #33243a)', // 촛불 켠 저녁
    effects: {},
  },
  house_front: {
    label: '서오네 집 앞',
    image: '',
    color: 'linear-gradient(#1d1a2c, #3a3150)', // 가로등 하나 있는 밤길
    effects: {},
  },

  // 물속 효과 예시: 그림 없이도 물속 느낌을 낼 수 있습니다
  underwater_fx: {
    label: '물속',
    image: '',
    color: 'linear-gradient(#a3b5dc, #4a4169)', // 위에서 아래로 두 색이 섞이는 바탕 (앞 색 → 뒤 색)
    // 원하는 것만 적으면 켜집니다
    //  waves: true    화면 아래 파도
    //  rays: true     위에서 비치는 빛줄기
    //  caustics: true 일렁이는 물빛 무늬
    //  bubbles: 24    떠오르는 물방울 개수
    //  dust: 30       떠다니는 빛 알갱이 개수
    //  tone           물방울·빛 알갱이의 색감: 'surface' 밝은 물 / 'deep' 깊은 물 / 'abyss' 아주 깊은 곳 / 'dusk' 노을
    effects: { rays: true, bubbles: 24, dust: 30, tone: 'surface' },
  },
};

/*
 *  (넣고 싶을 때만 쓰는 항목)
 *   fit: 'contain'           그림 전체가 잘리지 않고 보이게 (기본은 'cover' 창을 꽉 채움, 가장자리가 잘릴 수 있음)
 *   bgm: 'sounds/wave.mp3'   이 배경이 나올 때 틀 배경음
 */

// 없는 배경 이름을 잘못 적었을 때 대신 보여 줄 배경
export const fallbackBackground = 'sea';
