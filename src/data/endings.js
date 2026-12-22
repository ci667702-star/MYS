/**
 * ==================================================================
 *  endings.js — 엔딩
 * ==================================================================
 *  엔딩의 개수, 이름, 조건, 연출을 전부 여기서 정합니다. 정해진 엔딩은 없습니다.
 *  아래 두 개는 동작 확인용 빈 틀이니 지우거나 고치고, 필요한 만큼 추가하세요.
 *
 *  엔딩으로 가는 방법 (story.js)
 *   ▸ 직접 지정:  ending: 'ending_a'   (장면 끝, 선택지, next 조건 분기 어디서든)
 *   ▸ 자동 결정:  ending: 'auto'       → 아래 엔딩을 위에서부터 보며 condition 이
 *                                        처음으로 맞는 엔딩으로 감.
 *                                        condition 이 없는 엔딩은 '그 외 전부'
 *
 *  필드 (전부 선택)
 *  ------------------------------------------------------------------
 *  code          엔딩 번호/이름표 (목록과 카드 위에 표시)
 *  title         엔딩 제목
 *  subtitle      제목 아래 한 줄
 *  condition     자동 결정에 쓰는 조건 (v) => v.score >= 3
 *  background    엔딩 대사의 배경 id
 *  theme         창 색 테마 id (theme.js) 또는 { 변수: 값 } 객체
 *  characters    엔딩 시작 시 서 있는 캐릭터
 *  bgm           엔딩 배경음
 *  lines         엔딩 대사 (story.js 대사와 같은 형식)
 *  illustration  대사가 끝난 뒤 엔딩 카드 뒤에 깔리는 그림
 *  epilogue      엔딩 카드의 마무리 글 (줄바꿈 가능)
 *  hidden        true 면 달성 전까지 엔딩 목록에 자리조차 안 보임
 * ==================================================================
 */

export const endings = {
  ending_a: {
    code: '엔딩 1',
    title: '엔딩 제목',
    condition: (v) => v.score >= 1,
    background: 'sea',
    lines: [{ text: 'score 가 1 이상이라 이 엔딩이 골라졌습니다.' }],
    illustration: '',
    epilogue: '',
  },

  ending_b: {
    code: '엔딩 2',
    title: '엔딩 제목',
    // condition 이 없으므로 위 엔딩들의 조건이 모두 안 맞을 때 옵니다
    background: 'deep',
    theme: 'night',
    lines: [{ text: '다른 엔딩의 조건이 맞지 않아 이 엔딩으로 왔습니다.' }],
    illustration: '',
    epilogue: '',
  },
};
