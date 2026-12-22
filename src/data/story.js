/*
 * ==================================================================
 *  story.js — 이야기 (장면, 대사, 선택지)
 * ==================================================================
 *  이야기는 "장면" 여러 개로 이루어집니다. 장면 하나에는 대사가 여러 줄 들어가고,
 *  대사가 다 끝나면 선택지를 보여 주거나, 다음 장면으로 가거나, 엔딩으로 갑니다.
 *
 *  장면마다 맨 앞에 이름표(아래 예시의 start, end_check)가 있습니다.
 *  영어 소문자, 숫자, _ 로 짓고, "다음 장면으로 가라"고 할 때 이 이름표를 씁니다.
 *
 *  아래는 윤서오·민도해의 이야기입니다. 플레이어는 서오의 눈으로 봅니다.
 *  고치다가 쉼표(,)나 괄호({ } [ ])가 하나라도 빠지면 화면이 하얗게 됩니다.
 *  그럴 땐 방금 고친 줄의 쉼표와 괄호를 확인하세요.
 *
 *  (더 많은 예시는 README 5~7장에 있습니다)
 * ==================================================================
 *
 *  ▣ 장면에 적을 수 있는 것
 *     title       장면 창 위쪽 띠에 보일 장소 이름 (안 적으면 배경의 label)
 *     chapter     띠 오른쪽 작은 글씨. 예) '1장'
 *     background  배경 이름 (backgrounds.js)
 *     theme       창 색 (theme.js 의 테마 이름). 이 장면부터 바뀝니다
 *     characters  장면이 시작될 때 서 있는 캐릭터. 안 적으면 앞 장면 그대로
 *                 예) [{ id: 'char1', position: 'left' }, { id: 'char2', position: 'right' }]
 *     bgm         배경음 경로. null 로 적으면 음악을 멈춤
 *     lines       대사 목록 (아래 "대사" 참고)
 *
 *     대사가 끝나면 어디로 갈지 → 셋 중 하나를 적습니다
 *     choices     선택지를 보여 줌
 *     next        다음 장면 이름표.  예) next: 'school'
 *     ending      엔딩으로.  ending: '엔딩 이름표' 또는 ending: 'auto'
 *                 'auto' 로 적으면 endings.js 에 적은 조건을 보고 알아서 엔딩을 고릅니다
 *
 *  ▣ 대사에 적을 수 있는 것 (text 만 꼭 적고, 나머지는 필요할 때만)
 *     text        대사 내용
 *     speaker     말하는 캐릭터 이름표 (characters.js). 안 적으면 나레이션
 *     name        이름표에 다른 이름을 쓰고 싶을 때.  예) name: '???'
 *     expression  말하는 캐릭터의 표정 이름
 *     enter       캐릭터 등장.  예) enter: { id: 'char2', position: 'right' }
 *     exit        캐릭터 퇴장.  예) exit: 'char2'
 *     move        캐릭터 자리 옮기기.  예) move: { id: 'char1', position: 'center' }
 *                 자리(position): 'far-left' 맨 왼쪽 / 'left' / 'center' 가운데 / 'right' / 'far-right' 맨 오른쪽
 *     background  배경 바꾸기
 *     theme       창 색 바꾸기
 *     cg          화면을 가득 덮는 이벤트 그림. cg: null 로 닫기
 *     effect      화면 효과: 'shake' 흔들림 / 'flash' 번쩍 / 'dark' 어두워짐 / 'ripple' 물결
 *     bgm, sfx    배경음 바꾸기 / 효과음 한 번 틀기
 *     add, set    숫자 바꾸기 (아래 "숫자 기억하기" 참고)
 *
 *  ▣ 선택지에 적을 수 있는 것
 *     text        버튼에 보이는 글자
 *     next        고르면 갈 장면 이름표
 *     ending      고르면 바로 갈 엔딩 (엔딩 이름표 또는 'auto')
 *     add         숫자 더하기.  예) add: { score: 1 }  → score 가 1 올라감 (빼려면 -1)
 *     set         값 정하기.   예) set: { met: true }
 *     if          이 조건이 맞을 때만 선택지가 보임.  예) if: (v) => v.score >= 2
 *
 *  ▣ 조건 적는 법  (v) => v.이름 비교 숫자
 *     (v) => v.score >= 2        score 가 2 이상
 *     (v) => v.score < 0         score 가 0 보다 작음
 *     (v) => v.score === 3       score 가 정확히 3
 *     (v) => v.met               met 이 true 일 때
 *     (v) => v.score >= 2 && v.met     둘 다 맞을 때 (&& = 그리고)
 *     (v) => v.score >= 2 || v.met     둘 중 하나라도 맞을 때 (|| = 또는)
 *
 *  ▣ 숫자에 따라 다른 장면으로 가기
 *     next 에 [ ] 로 여러 줄을 적으면, 위에서부터 보고 조건이 처음 맞는 곳으로 갑니다.
 *     next: [
 *       { if: (v) => v.score >= 3, scene: 'good' },     score 가 3 이상이면 good 장면
 *       { if: (v) => v.met, ending: 'ending_a' },       아니고 met 이면 ending_a 엔딩
 *       { scene: 'normal' },                            둘 다 아니면 normal 장면
 *     ]
 * ==================================================================
 */

// 이야기를 시작할 장면의 이름표
export const storyStart = 'start';

// 숫자 기억하기: 이야기 동안 기억할 숫자와 처음 값을 적습니다.
//  date : 상태 상자에 보이는 날짜 (글자)
//  hurt : 서운함. 서오가 참고 넘길 때마다 1씩 오릅니다 (상태 상자에 게이지로 보임)
//  talk : 서오가 솔직하게 말한 횟수 (화면에는 안 보임)
// 엔딩은 hurt 와 talk 로 정해집니다 (endings.js)
export const initialVariables = {
  date: '12월 14일',
  hurt: 0,
  talk: 0,
};

export const scenes = {
  // ───────── 1. 일주일 전, 도해네 소파 ─────────
  start: {
    chapter: '기념일 일주일 전',
    background: 'dohae_home',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { text: '일요일 저녁. 도해네 거실.' },
      { text: '아무도 안 보는 예능 프로그램이 혼자 떠들고 있다.' },
      { text: '3년. 이 소파에 나란히 앉아 있던 시간을 다 합치면 얼마나 될까.' },
      { speaker: 'char1', text: '오빠.' },
      { speaker: 'char2', text: '으응?' },
      { speaker: 'char1', text: '……아니야.' },
      { text: '예전엔 내가 부르기도 전에 먼저 돌아봤는데. 지금 도해의 눈은 휴대폰 화면에 가 있다.' },
      { text: '나는 말없이 도해 어깨에 머리를 기댔다.' },
      { speaker: 'char2', text: '왜애~ 서오야아. 졸려어?' },
      { text: '익숙한 손이 내 머리를 쓸어내린다. 다정하다.' },
      { text: '근데 눈은, 여전히 화면에서 떨어지지 않는다.' },
    ],
    choices: [
      { text: '"폰 좀 내려놔." 휴대폰을 뺏는다', add: { talk: 1 }, next: 'start_a' },
      { text: '아무 말 없이 그냥 기대 있는다', add: { hurt: 1 }, next: 'start_b' },
    ],
  },

  start_a: {
    lines: [
      { speaker: 'char1', text: '폰 좀 내려놔. 나 여기 있거든?' },
      { speaker: 'char2', text: '아, 미안 미안~ 회사 단톡방이라아.' },
      { text: '도해는 순순히 휴대폰을 엎어 놓았다. 그리고 웃으면서 팔을 벌렸다.' },
      { speaker: 'char2', text: '자, 이제 서오만 볼게에. 됐지이?' },
      { speaker: 'char1', text: '……됐어.' },
      { text: '됐다고 했는데.' },
      { text: '그 팔이, 내가 말하기 전에는 벌어지지 않았다는 게 자꾸 걸렸다.' },
    ],
    next: 'plan',
  },

  start_b: {
    lines: [
      { text: '나는 아무 말도 하지 않았다.' },
      { text: '도해의 손은 계속 내 머리 위에 있었고, 눈은 계속 화면에 있었다.' },
      { speaker: 'char2', text: '서오 머리에서 좋은 냄새 난다아.' },
      { speaker: 'char1', text: '……샴푸 바꾼 지 두 달 됐거든.' },
      { speaker: 'char2', text: '그래애? 몰랐네에.' },
      { text: '몰랐겠지.' },
    ],
    next: 'plan',
  },

  // ───────── 2. 기념일 계획, 밤의 전화 ─────────
  plan: {
    chapter: '기념일 엿새 전',
    background: 'seoh_room',
    theme: 'night',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { set: { date: '12월 15일' }, text: '다음 날 밤. 불 끈 방에서 전화를 걸었다.' },
      { speaker: 'char1', text: '21일. 뭐 할 거야?' },
      { speaker: 'char2', text: '21일? ……아아, 기념일!' },
      { text: '"아아." 방금 떠올렸다는 소리다.' },
      { speaker: 'char2', text: '서오 가고 싶은 데 있어어? 아무 데나아. 서오가 정해애.' },
      { speaker: 'char1', text: '작년에도 내가 정했잖아.' },
      { speaker: 'char2', text: '그랬나아? 그럼 올해도 서오가 정해 주면 되겠다아. 서오가 고르는 데는 다 좋던데에.' },
      { text: '칭찬처럼 들렸다. 칭찬이 맞을지도 모른다.' },
      { text: '근데 왜, 숙제를 떠넘기는 소리로 들리지.' },
    ],
    choices: [
      { text: '"같이 정해. 오빠도 하나는 생각해 와."', add: { talk: 1 }, next: 'plan_a' },
      { text: '"……됐어. 내가 할게."', add: { hurt: 1 }, next: 'plan_b' },
    ],
  },

  plan_a: {
    lines: [
      { speaker: 'char1', text: '같이 정해. 오빠도 하나는 생각해 와. 숙제야.' },
      { speaker: 'char2', text: '숙제애? ㅋㅋ 알겠어어, 알겠어. 우리 서오 단호하네에.' },
      { speaker: 'char2', text: '그럼 토요일에 만나서, 같이 걸으면서 정하자아. 데이트 겸.' },
      { text: '데이트.' },
      { text: '그 말을 도해 입에서 먼저 들은 게 언제였더라.' },
    ],
    next: 'date',
  },

  plan_b: {
    lines: [
      { speaker: 'char1', text: '……됐어. 내가 할게.' },
      { speaker: 'char2', text: '역시 서오밖에 없다아. 고마워어.' },
      { speaker: 'char2', text: '아, 토요일에 시간 돼? 오랜만에 밖에서 보자아. 서오 보고 싶어서어.' },
      { text: '보고 싶다는 말. 반가워야 하는데.' },
      { text: '나는 그 말이 몇 번째 습관인지부터 세고 있었다.' },
    ],
    next: 'date',
  },

  // ───────── 3. 토요일 데이트 ─────────
  date: {
    chapter: '기념일 나흘 전',
    background: 'date_street',
    theme: 'classic',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { set: { date: '12월 17일' }, text: '토요일 오후. 사람 많은 거리.' },
      { text: '도해는 약속 시간보다 10분 일찍 와 있었다.' },
      { speaker: 'char2', text: '서오야아! 여기이.' },
      { text: '손을 크게 흔드는 모습이 3년 전이랑 똑같아서, 하마터면 웃을 뻔했다.' },
      { speaker: 'char1', text: '웬일로 일찍 왔대.' },
      { speaker: 'char2', text: '서오 기다리게 하면 또 삐질 거잖아아.' },
      { speaker: 'char1', text: '안 삐지거든?' },
      { speaker: 'char2', text: '으응, 안 삐지지이. 알지이.' },
      { text: '도해는 웃으면서 내 목도리를 고쳐 맸다. 다정한 손이었다.' },
      { text: '우리는 한참을 걸었다. 소품 가게, 붕어빵 노점, 처음 보는 카페.' },
      { speaker: 'char2', text: '서오 이거 좋아하지 않아? 딸기 들어간 거어.' },
      { speaker: 'char1', text: '……그건 작년까지고. 요즘은 안 먹어.' },
      { speaker: 'char2', text: '아 진짜? 언제부터어?' },
      { text: '언제부터였는지 나도 모르겠다.' },
      { text: '아마, 오빠가 안 물어보기 시작했을 때부터.' },
      { text: '해 질 무렵. 연인들이 줄 서 있는 사진 부스 앞에서 발이 멈췄다.' },
      { speaker: 'char1', text: '……찍을래?' },
      { speaker: 'char2', text: '으응? 아, 그래애. 서오 찍고 싶으면.' },
      { text: '서오 찍고 싶으면.' },
      { text: '오빠는?' },
    ],
    choices: [
      { text: '"오빠는? 오빠는 안 찍고 싶어?"', add: { talk: 1 }, next: 'date_a' },
      { text: '"아니야, 됐어. 가자."', add: { hurt: 1 }, next: 'date_b' },
    ],
  },

  date_a: {
    lines: [
      { speaker: 'char1', text: '오빠는? 오빠는 안 찍고 싶어?' },
      { text: '아주 잠깐, 대답이 늦었다.' },
      { speaker: 'char2', text: '……찍고 싶지이. 당연하지이. 서오랑 찍는 건데에.' },
      { text: '부스 안에서 도해는 시키는 대로 브이도 하고, 볼도 맞댔다.' },
      { text: '마지막 컷에서는 내 볼에 입을 맞췄다.' },
      { text: '사진 속 우리는 꽤 행복해 보였다.' },
      { text: '사진은, 거짓말을 참 잘한다.' },
    ],
    next: 'late',
  },

  date_b: {
    lines: [
      { speaker: 'char1', text: '아니야, 됐어. 가자.' },
      { speaker: 'char2', text: '에이, 왜애. 찍자아. 서오 하고 싶은 거 하자니까아.' },
      { speaker: 'char1', text: '됐다고. 추워.' },
      { speaker: 'char2', text: '으응…… 그럼 따뜻한 거 마시러 가자아.' },
      { text: '도해는 더 묻지 않았다. 예전 같았으면 기어이 나를 부스 안으로 밀어 넣었을 텐데.' },
      { text: '붙잡아 주길 바라면서 먼저 손을 놓는 나도, 참 못났다.' },
    ],
    next: 'late',
  },

  // ───────── 4. 늦은 밤의 답장 ─────────
  late: {
    chapter: '기념일 이틀 전',
    background: 'seoh_room',
    theme: 'night',
    characters: [],
    lines: [
      { set: { date: '12월 19일' }, text: '목요일 밤. 아니, 금요일 새벽 1시.' },
      { text: '[오빠 회식 끝나면 연락해] 를 보낸 게 저녁 9시였다.' },
      { text: '숫자 1은 11시쯤 사라졌다. 답장은 없었다.' },
      { text: '1시 12분. 휴대폰이 울렸다.' },
      { speaker: 'char2', text: '[미안 미안~ 서오 자는 줄 알았지이ㅠㅠ 지금 들어왔어어]' },
      { speaker: 'char2', text: '[내일 연락할게에 잘 자 서오야아]' },
      { text: '자는 줄 알았으면. 깨울까 봐 안 보낸 거라면.' },
      { text: '그럼 11시엔, 왜 읽기만 했어.' },
    ],
    choices: [
      { text: '[나 안 잤어. 기다렸어. 서운해.]', add: { talk: 1 }, next: 'late_a' },
      { text: '[응 괜찮아 잘 자]', add: { hurt: 1 }, next: 'late_b' },
    ],
  },

  late_a: {
    lines: [
      { speaker: 'char1', text: '[나 안 잤어. 기다렸어. 솔직히 서운해.]' },
      { text: '보내 놓고 한참을 쳐다봤다. 3분 뒤에 전화가 왔다.' },
      { speaker: 'char2', enter: { id: 'char2', position: 'center' }, text: '서오야아…… 미안해애. 진짜 미안. 정신이 하나도 없었어어.' },
      { speaker: 'char1', text: '읽었잖아. 11시에.' },
      { speaker: 'char2', text: '……응. 읽었어. 답장해야지 하고 까먹었어. 그건 내가 잘못했어어.' },
      { text: '변명하지 않는 게 도해의 좋은 점이다.' },
      { text: '근데 사과를 받는 것마저 익숙해지는 게, 무서웠다.' },
      { speaker: 'char2', text: '기념일에 맛있는 거 먹자아. 응?' },
      { speaker: 'char1', text: '……응.' },
    ],
    next: 'anniv',
  },

  late_b: {
    lines: [
      { speaker: 'char1', text: '[응 괜찮아 잘 자]' },
      { text: '괜찮아. 3년 동안 제일 많이 한 거짓말.' },
      { speaker: 'char2', text: '[웅웅 서오도 잘 자아 ♥]' },
      { text: '하트. 예전엔 세 개였다.' },
      { text: '나는 어느새, 그런 걸 세는 사람이 돼 버렸다.' },
    ],
    next: 'anniv',
  },

  // ───────── 5. 3주년 기념일 ─────────
  anniv: {
    chapter: '3주년',
    background: 'restaurant',
    theme: 'classic',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { set: { date: '12월 21일' }, text: '3주년. 내가 고른 레스토랑, 창가 자리.' },
      { speaker: 'char2', text: '와아, 여기 예쁘다아. 역시 서오가 고르면 다르다니까아.' },
      { text: '도해가 작은 쇼핑백을 내밀었다. 목걸이였다. 예뻤다.' },
      { speaker: 'char1', text: '……예쁘네.' },
      { speaker: 'char2', text: '마음에 들어어? 다행이다아. 직원분이 요즘 이게 제일 잘 나간대서어.' },
      { text: '직원분이. 오빠가 고른 게 아니라.' },
      { text: '밥을 먹는 내내 도해는 다정했다. 내 접시에 고기를 덜어 주고, 물이 비면 채워 주고, 내 말에 꼬박꼬박 웃었다.' },
      { text: '다정했다. 그래서 더 이상했다.' },
      { text: '누가 열심히 숙제하는 걸 옆에서 지켜보는 기분이었다.' },
      { speaker: 'char1', text: '오빠, 우리 처음 만난 날 기억나?' },
      { speaker: 'char2', text: '당연하지이. 그 카페…… 어디였지? 합정? 망원?' },
      { speaker: 'char1', text: '연남동.' },
      { speaker: 'char2', text: '아 맞다, 연남동! 서오 그때 머리 짧았잖아아.' },
      { speaker: 'char1', text: '그건 두 번째 만났을 때고.' },
      { speaker: 'char2', text: '……그랬나아? 왜 또 그래애, 서오야아. 기념일인데 오늘은 웃자아. 응?' },
      { text: '왜 또 그래.' },
      { text: '그 말에, 속에서 뭔가 툭 끊어지는 소리가 났다.' },
    ],
    choices: [
      { text: '숨을 고르고, 지금 마음을 그대로 말한다', add: { talk: 1 }, next: 'anniv_a' },
      { text: '"……아니야. 먹자." 꾹 참는다', add: { hurt: 1 }, next: 'anniv_b' },
    ],
  },

  anniv_a: {
    lines: [
      { speaker: 'char1', text: '오빠. 나 요즘 오빠랑 있으면 외로워.' },
      { speaker: 'char2', text: '……어?' },
      { speaker: 'char1', text: '오빠는 다정해. 근데 그게 다야. 내가 먼저 안 하면, 오빠는 아무것도 안 해.' },
      { speaker: 'char1', text: '안아 달라면 안아 주고, 정하라면 내가 정하고, 서운하다면 사과해. 근데 딱 거기까지라고.' },
      { text: '도해는 한참 동안 포크만 만지작거렸다.' },
      { speaker: 'char2', text: '……서오야. 집에 가면서 얘기하자. 여기서 말고오.' },
    ],
    next: 'end_talk',
  },

  anniv_b: {
    lines: [
      { speaker: 'char1', text: '……아니야. 먹자.' },
      { speaker: 'char2', text: '으응, 먹자아. 이거 맛있다, 서오야. 먹어 봐아.' },
      { text: '나는 웃었다. 3년 동안 연습해서, 웃는 건 잘했다.' },
      { text: '디저트가 나올 때까지 나는 한 번도 도해의 눈을 보지 않았다. 도해는 눈치채지 못했다.' },
      { text: '아니면 눈치채고도 모른 척해 주는, 그런 다정함이었을까.' },
    ],
    next: 'end_talk',
  },

  // ───────── 6. 집 앞 ─────────
  end_talk: {
    chapter: '3주년, 밤',
    background: 'house_front',
    theme: 'night',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { set: { date: '12월 21일 밤' }, text: '집 앞. 가로등 하나.' },
      { text: '도해는 늘 그렇듯, 여기까지 데려다줬다.' },
      { speaker: 'char2', text: '추운데 얼른 들어가아. 오늘 즐거웠어, 서오야아.' },
      { text: '즐거웠어.' },
      { speaker: 'char1', text: '오빠.' },
      { speaker: 'char2', text: '으응?' },
      { speaker: 'char1', text: '오빠, 나 아직 좋아해?' },
      { speaker: 'char2', text: '……당연하지이. 갑자기 왜애.' },
      { text: '당연하지. 대답이 너무 빨라서, 생각을 안 하고 한 대답 같았다.' },
      { speaker: 'char1', text: '난 오빠 좋아해. 아직도, 엄청.' },
      { speaker: 'char1', text: '근데 오빠 옆에 있으면 자꾸 내가 작아져. 사랑받으려고 애쓰는 것 같아서. 그게 너무 비참해.' },
      { speaker: 'char2', text: '서오야, 그런 거 아니야아. 나는 그냥…… 요즘 좀 피곤해서어.' },
      { speaker: 'char1', text: '3년째 피곤했어? 아니잖아.' },
      { text: '목이 메었다. 울고 싶지 않았는데.' },
      { speaker: 'char1', effect: 'dark', text: '……우리 헤어지자.' },
    ],
    ending: 'auto',
  },
};
