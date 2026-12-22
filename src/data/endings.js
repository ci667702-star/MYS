/*
 * ==================================================================
 *  endings.js — 엔딩
 * ==================================================================
 *  엔딩을 몇 개 만들지, 이름이 무엇인지, 어떤 조건에서 가는지 전부 여기서 정합니다.
 *  아래는 서오·도해 이야기의 엔딩 3개입니다. 위에서부터 조건을 봅니다.
 *
 *  엔딩마다 맨 앞에 이름표(아래 예시의 ending_a, ending_b)가 있습니다.
 *  영어 소문자, 숫자, _ 로 짓습니다.
 *
 *  ▣ 엔딩으로 보내는 두 가지 방법 (story.js 에 적습니다)
 *   1) 직접 정하기 : ending: 'ending_a'   → 무조건 그 엔딩으로 갑니다
 *   2) 알아서 고르기: ending: 'auto'       → 아래 엔딩을 위에서부터 차례로 보면서
 *                                          condition(조건)이 처음 맞는 엔딩으로 갑니다.
 *                                          condition 을 안 적은 엔딩은 "나머지 전부" 입니다.
 *      그래서 조건이 까다로운 엔딩을 위쪽에, 조건 없는 엔딩을 맨 아래에 두세요.
 *
 *  ▣ 엔딩에 적을 수 있는 것 (전부 필요할 때만)
 *     code          엔딩 번호나 이름표.  예) 'END 1', '진엔딩'
 *     title         엔딩 제목
 *     subtitle      제목 아래 작은 한 줄
 *     condition     'auto' 일 때 쓰는 조건.  예) (v) => v.score >= 3   (조건 적는 법은 story.js 맨 위 참고)
 *     background    엔딩 대사의 배경 이름
 *     theme         창 색 (theme.js 의 테마 이름)
 *     characters    엔딩이 시작될 때 서 있는 캐릭터.  예) [{ id: 'char1', position: 'center' }]
 *     bgm           엔딩 배경음
 *     lines         엔딩 대사 (story.js 의 대사와 똑같이 씁니다). 비워 두면 바로 엔딩 카드가 나옵니다
 *     illustration  대사가 끝난 뒤 엔딩 카드 뒤에 깔리는 그림
 *     epilogue      엔딩 카드에 들어가는 마무리 글. ` ` 로 감싸면 여러 줄로 쓸 수 있습니다
 *     hidden        true 로 적으면, 보기 전까지는 엔딩 목록에 자리조차 보이지 않습니다
 *
 *  플레이어가 본 엔딩은 브라우저에 기록되고, 엔딩 목록에서 다시 볼 수 있습니다.
 * ==================================================================
 */

export const endings = {
  // 서운함이 4 이상: 끝까지 참기만 했을 때
  ending_breakup: {
    code: '엔딩 1',
    title: '다정한 이별',
    subtitle: '끝까지 다정해서, 끝까지 아팠다',
    condition: (v) => v.hurt >= 4,
    background: 'house_front',
    theme: 'night',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { text: '도해는 한참 동안 대답하지 않았다.' },
      { speaker: 'char2', text: '……서오가 그게 편하면.' },
      { text: '붙잡지 않았다. 끝까지 다정했다.' },
      { speaker: 'char2', text: '들어가아. 감기 걸려어.' },
      { text: '그 말까지 너무 다정해서, 나는 현관문을 닫고 나서야 울었다.' },
    ],
    illustration: '',
    epilogue: `한 번도 싸우지 않았다.
그래서 한 번도, 제대로 말하지 못했다.`,
  },

  // 솔직하게 말한 게 3번 이상: 서오가 계속 마음을 말해 왔을 때
  ending_hold: {
    code: '엔딩 2',
    title: '처음으로, 먼저',
    subtitle: '3년 만에 처음 잡힌 손',
    condition: (v) => v.talk >= 3,
    background: 'house_front',
    theme: 'night',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { text: '돌아서려는 순간, 손목이 잡혔다.' },
      { text: '3년 동안 늘 내가 먼저 잡던 손이었다.' },
      { speaker: 'char2', text: '……싫어.' },
      { speaker: 'char2', text: '미안해, 서오야. 나 사실 알고 있었어. 내가 변한 거. 서오가 계속 말해 줬는데, 모른 척했어.' },
      { speaker: 'char2', text: '편해서 그랬어. 서오는 늘 거기 있을 것 같아서. 근데 지금, 서오가 진짜 갈 것 같으니까…… 무서워.' },
      { speaker: 'char1', text: '……이제 와서.' },
      { speaker: 'char2', text: '응. 이제 와서. 그래도 한 번만, 이번엔 내가 먼저 할게. 데이트도, 기념일도, 안아 주는 것도.' },
      { speaker: 'char2', text: '숙제 말고. 내가 하고 싶어서.' },
      { text: '처음으로, 도해가 말끝을 늘이지 않았다.' },
      { text: '나는 대답 대신, 잡힌 손을 빼지 않았다.' },
    ],
    illustration: '',
    epilogue: `헤어지자는 말은 끝이 아니라,
처음으로 제대로 싸운 날이 되었다.`,
  },

  // 그 사이: 참기도 하고 말하기도 했을 때
  ending_time: {
    code: '엔딩 3',
    title: '잠깐의 거리',
    subtitle: '한 달만, 떨어져 있기로 했다',
    background: 'house_front',
    theme: 'night',
    characters: [{ id: 'char2', position: 'center' }],
    lines: [
      { text: '도해는 한참 동안 바닥만 보았다.' },
      { speaker: 'char2', text: '……헤어지는 건 싫어. 근데 지금 내가 붙잡으면, 서오는 또 참겠지.' },
      { speaker: 'char2', text: '우리 조금만 떨어져 있자. 한 달만. 내가 왜 이렇게 됐는지, 나도 생각해 볼게.' },
      { speaker: 'char1', text: '……그러다 진짜 끝나면?' },
      { speaker: 'char2', text: '그럼…… 그게 답이겠지이.' },
      { text: '마지막 말에만 익숙한 말꼬리가 붙어 있어서, 나는 웃는 것도 우는 것도 아닌 얼굴이 되었다.' },
    ],
    illustration: '',
    epilogue: `사랑하는 건 맞았다.
다만 그게 전부는 아니었다.`,
  },
};
