/**
 * ==================================================================
 *  memories.js — 유리병 편지
 * ==================================================================
 *  해변에 떠밀려 온 유리병들입니다. 병을 클릭하면 안에 든 편지가 펼쳐집니다.
 *
 *  ┌─ bottleAuthors : 작성자 종류 ────────────────────────────────
 *  │ key       작성자 id (bottles[].author 에 씀)
 *  │ label     화면에 표시할 이름 (필터 버튼, 편지 서명)
 *  │ glass     유리병 색 (CSS 색상)
 *  │ paper     편지지 색
 *  │ ink       글씨 색
 *  │ character (선택) characters.js 의 캐릭터 id — 편지에 캐릭터 이름/색을 쓰고 싶을 때
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ bottles : 유리병 목록 ─ 배열 순서대로 떠오릅니다 ──────────────
 *  │ id        고유 id (영문, 겹치지 않게)
 *  │ author    bottleAuthors 의 key
 *  │ title     편지 제목 (병 위에 마우스를 올리면 보임)
 *  │ content   편지 내용. 여러 줄은 백틱(`)으로 감싸 줄바꿈
 *  │ date      (선택) 편지에 적힐 날짜/시점 문구
 *  │ image     (선택) 편지 안에 함께 넣을 그림 경로
 *  │ bottleImage (선택) 기본 유리병 그림 대신 쓸 병 이미지 경로
 *  │ position  (선택) 병 위치 { x: 0~100, y: 0~100 } (%). 생략하면 자동 배치
 *  │ size      (선택) 병 크기 배율 (기본 1)
 *  └──────────────────────────────────────────────────────────────
 * ==================================================================
 */

export const bottleAuthors = {
  mermaid: {
    label: '인어',
    character: 'mermaid',
    glass: '#4fd6c4',
    paper: '#e8f1ec',
    ink: '#14394a',
  },
  girl: {
    label: '소녀',
    character: 'girl',
    glass: '#8fbaff',
    paper: '#fbf6ec',
    ink: '#2b2f4a',
  },
  sea: {
    label: '바다',
    glass: '#6f86c9',
    paper: '#dfe6f2',
    ink: '#1d2a4d',
  },
};

export const bottles = [
  {
    id: 'bottle-01',
    author: 'mermaid',
    title: '[편지 제목]',
    date: '[시점]',
    content: `[더미 편지 내용]
src/data/memories.js 의 bottles 배열에 편지를 추가하세요.`,
  },
  {
    id: 'bottle-02',
    author: 'girl',
    title: '[편지 제목]',
    date: '[시점]',
    content: `[더미 편지 내용]
여러 줄을 쓰면
줄바꿈이 그대로 보입니다.`,
  },
  {
    id: 'bottle-03',
    author: 'sea',
    title: '[편지 제목]',
    content: `[더미 편지 내용] 작성자가 '바다'인 편지입니다.`,
  },
  {
    id: 'bottle-04',
    author: 'mermaid',
    title: '[편지 제목]',
    content: `[더미 편지 내용]`,
    size: 1.2,
  },
  {
    id: 'bottle-05',
    author: 'girl',
    title: '[편지 제목]',
    content: `[더미 편지 내용]`,
  },
  {
    id: 'bottle-06',
    author: 'sea',
    title: '[편지 제목]',
    content: `[더미 편지 내용]`,
    size: 0.85,
  },
];
