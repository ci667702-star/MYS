/**
 * ==================================================================
 *  relationship.js — 관계 화면
 * ==================================================================
 *  두 캐릭터의 관계를 소개하는 화면입니다.
 *  필요 없으면 site.js 의 menu 에서 'relationship' 줄을 지우세요.
 *  비워 둔 항목은 화면에서 자리째 사라집니다.
 *
 *  pair          두 캐릭터 id [왼쪽, 오른쪽] (characters.js)
 *  title         관계 이름
 *  subtitle      제목 아래 한 줄
 *  intro         소개 글 (줄바꿈 가능)
 *  heroImage     (선택) 두 사람 그림. 없으면 두 스탠딩을 나란히
 *  keywords      관계를 나타내는 단어들
 *
 *  thoughts      서로에 대한 생각 [{ from, to, text }]  (from / to 는 캐릭터 id)
 *
 *  episodes      일화 목록. 왼쪽 목록에서 골라 읽음
 *    title         일화 제목
 *    illustration  (선택) 그림
 *    text          본문 (줄바꿈 가능)
 *    dialogue      (선택) 짧은 대화 [{ speaker: 캐릭터 id, text }]
 * ==================================================================
 */

export const relationship = {
  pair: ['char1', 'char2'],
  title: '',
  subtitle: '',
  intro: '',
  heroImage: '',
  keywords: [],

  thoughts: [
    { from: 'char1', to: 'char2', text: '' },
    { from: 'char2', to: 'char1', text: '' },
  ],

  episodes: [
    {
      title: '첫 번째 일화',
      text: '',
      dialogue: [],
    },
  ],
};
