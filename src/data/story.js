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
 *  아래 두 장면은 동작을 확인하는 예시입니다. 지우고 새로 쓰면 됩니다.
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
// 이름과 개수는 마음대로입니다.  예) { love: 0, money: 100, met: false }
// 선택지나 대사의 add / set 으로 바뀌고, 조건(if)과 엔딩 조건에서 읽습니다.
// 상태 창에 보이게 하려면 site.js 의 story.status 에 적으세요.
export const initialVariables = {
  score: 0,
};

export const scenes = {
  start: {
    background: 'sea',
    characters: [{ id: 'char1', position: 'left' }],
    lines: [
      { text: '첫 대사입니다. 화면을 누르면 다음 대사로 넘어갑니다.' },
      { speaker: 'char1', text: '캐릭터가 하는 말은 speaker 에 그 캐릭터의 이름표를 적습니다.' },
      {
        speaker: 'char2',
        enter: { id: 'char2', position: 'right' },
        text: '이 줄에서 캐릭터 2가 오른쪽에 등장했습니다.',
      },
      { text: '아래 선택지는 숫자 score 를 바꿉니다.' },
    ],
    choices: [
      { text: 'score 를 1 올린다', add: { score: 1 }, next: 'end_check' },
      { text: '그대로 둔다', next: 'end_check' },
    ],
  },

  end_check: {
    lines: [{ text: '어떤 엔딩으로 갈지는 endings.js 에 적은 조건이 정합니다.' }],
    ending: 'auto',
  },
};
