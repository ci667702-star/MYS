/**
 * ==================================================================
 *  endings.js — 엔딩 등록
 * ==================================================================
 *  ▸ 객체의 key 가 엔딩 id 입니다. story.js 에서 ending: 'end01' 로 부릅니다.
 *  ▸ 엔딩 목록 화면의 순서 = 이 객체에 적힌 순서입니다.
 *  ▸ 엔딩에 도달하면 브라우저(localStorage)에 기록되어 엔딩 목록에서 다시 볼 수 있습니다.
 *
 *  필드 설명
 *  ------------------------------------------------------------------
 *  code          엔딩 번호 표기 (예: 'END 01')
 *  title         엔딩 제목
 *  subtitle      제목 아래 한 줄 (선택)
 *  theme         엔딩 화면 색감: 'tide'(밝고 맑음) | 'abyss'(붉고 어두움)
 *  background    엔딩 대사가 나올 때의 배경 id (backgrounds.js)
 *  characters    엔딩 시작 시 무대 위 캐릭터 (story.js 장면과 같은 형식)
 *  bgm           (선택) 엔딩 배경음
 *  lines         엔딩 대사 목록 — story.js 의 대사(line)와 완전히 같은 형식
 *                (cg, effect, expression, enter, exit 등 모두 사용 가능)
 *  illustration  대사가 끝난 뒤 엔딩 카드 뒤에 깔리는 일러스트 (없으면 배경만)
 *  epilogue      엔딩 카드에 표시할 마무리 문장 (여러 줄 가능)
 * ==================================================================
 */

export const endings = {
  end01: {
    code: 'END 01',
    title: '사귀기',
    subtitle: '[엔딩 부제를 입력하세요]',
    theme: 'tide',
    background: 'ending_01',
    characters: [
      { id: 'girl', position: 'left', expression: 'smile' },
      { id: 'mermaid', position: 'right', expression: 'smile' },
    ],
    bgm: null,
    lines: [
      { text: '[END 01 나레이션] 엔딩 전용 대사입니다. src/data/endings.js 에서 수정하세요.' },
      { speaker: 'girl', expression: 'blush', text: '[소녀 대사] 엔딩 대사 예시.' },
      { speaker: 'mermaid', expression: 'smile', effect: 'flash', text: '[인어 대사] 엔딩 대사 예시.' },
    ],
    illustration: null,
    epilogue: `[에필로그 문장을 입력하세요]
여러 줄로 쓸 수 있습니다.`,
  },

  end02: {
    code: 'END 02',
    title: '잡아먹히기',
    subtitle: '[엔딩 부제를 입력하세요]',
    theme: 'abyss',
    background: 'ending_02',
    characters: [{ id: 'mermaid', position: 'center', expression: 'dark' }],
    bgm: null,
    lines: [
      { text: '[END 02 나레이션] 어두운 엔딩의 예시입니다.', effect: 'dark' },
      { speaker: 'mermaid', expression: 'dark', effect: 'shake', text: '[인어 대사] 엔딩 대사 예시.' },
      { exit: 'mermaid', effect: 'flash', text: '[나레이션] 마지막 대사가 끝나면 엔딩 카드가 나타납니다.' },
    ],
    illustration: null,
    epilogue: `[에필로그 문장을 입력하세요]`,
  },
};
