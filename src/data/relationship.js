/**
 * ==================================================================
 *  relationship.js — 관계성 소개 페이지
 * ==================================================================
 *  두 캐릭터의 관계를 스크롤로 읽어 내려가는 페이지입니다.
 *  섹션 순서: 히어로(두 사람) → 키워드 → 서로에 대한 생각 → 일화들
 *
 *  필드 설명
 *  ------------------------------------------------------------------
 *  pair          관계의 두 캐릭터 id [왼쪽, 오른쪽] (characters.js)
 *  title         큰 제목
 *  subtitle      부제
 *  intro         소개 문단
 *  heroImage     (선택) 두 사람이 함께 있는 일러스트. 없으면 두 스탠딩을 나란히 표시
 *  keywords      관계를 나타내는 키워드 배열
 *
 *  thoughts      서로에 대한 생각 [{ from, to, text }]
 *                from / to 는 캐릭터 id
 *
 *  episodes      일화 목록. 배열 순서대로 스크롤하며 나타납니다
 *    label         작은 라벨 (예: 'EPISODE 01')
 *    title         일화 제목
 *    illustration  (선택) 일러스트 경로
 *    text          본문 (여러 줄 가능)
 *    dialogue      (선택) 짧은 대화 [{ speaker: 캐릭터id, text }]
 * ==================================================================
 */

export const relationship = {
  pair: ['mermaid', 'girl'],
  title: '[관계 제목]',
  subtitle: 'Between the Abyss and the Shore',
  intro: `[더미 텍스트] 두 사람의 관계를 소개하는 문단을 입력하세요.
src/data/relationship.js 에서 수정할 수 있습니다.`,
  heroImage: null,
  keywords: ['키워드 1', '키워드 2', '키워드 3', '키워드 4'],

  thoughts: [
    { from: 'mermaid', to: 'girl', text: '[인어가 소녀에 대해 생각하는 것]' },
    { from: 'girl', to: 'mermaid', text: '[소녀가 인어에 대해 생각하는 것]' },
  ],

  episodes: [
    {
      label: 'EPISODE 01',
      title: '[일화 제목]',
      illustration: null,
      text: `[일화 본문을 입력하세요]`,
      dialogue: [
        { speaker: 'girl', text: '[대화 예시]' },
        { speaker: 'mermaid', text: '[대화 예시]' },
      ],
    },
    {
      label: 'EPISODE 02',
      title: '[일화 제목]',
      illustration: null,
      text: `[일화 본문을 입력하세요]`,
    },
    {
      label: 'EPISODE 03',
      title: '[일화 제목]',
      illustration: null,
      text: `[일화 본문을 입력하세요]`,
      dialogue: [{ speaker: 'mermaid', text: '[대화 예시]' }],
    },
  ],
};
