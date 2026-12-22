/**
 * ==================================================================
 *  memories.js — 편지 (유리병)
 * ==================================================================
 *  편지 화면에 떠 있는 병들입니다. 병을 누르면 편지가 열립니다.
 *  이 화면이 필요 없으면 site.js 의 menu 에서 'bottles' 줄을 지우세요.
 *
 *  ┌─ bottleAuthors : 보낸 사람 ───────────────────────────────────
 *  │ key       보낸 사람 id (bottles[].author 에 씀)
 *  │ label     화면에 보일 이름 (왼쪽 목록)
 *  │ character (선택) characters.js 의 캐릭터 id. 편지 끝에 그 캐릭터 이름이 서명됨
 *  │ glass     유리병 색
 *  │ paper     병 속 종이 색
 *  │ theme     (선택) 편지 창 색. theme.js 테마 id 또는 색 객체 (기본: paperTheme)
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ bottles : 병 목록 ─ 적힌 순서대로 나타납니다 ──────────────────
 *  │ id          고유 id (영문, 겹치지 않게)
 *  │ author      bottleAuthors 의 key
 *  │ title       편지 창 타이틀 바, 병 밑 이름표
 *  │ content     편지 내용. 백틱(`)으로 감싸면 줄바꿈 그대로
 *  │ date        (선택) 편지 맨 위 작은 글씨
 *  │ image       (선택) 편지 안 그림
 *  │ bottleImage (선택) 기본 병 그림 대신 쓸 병 이미지
 *  │ position    (선택) 병 위치 { x: 0~100, y: 0~100 } (%). 생략하면 자동 배치
 *  │ size        (선택) 병 크기 배율 (기본 1)
 *  └──────────────────────────────────────────────────────────────
 * ==================================================================
 */

export const bottleAuthors = {
  char1: {
    label: '캐릭터 1',
    character: 'char1',
    glass: '#7fd0e0',
    paper: '#f5ecd6',
  },
  char2: {
    label: '캐릭터 2',
    character: 'char2',
    glass: '#e8c36a',
    paper: '#f5ecd6',
  },
};

export const bottles = [
  {
    id: 'letter-01',
    author: 'char1',
    title: '편지 제목',
    content: `편지 내용은 memories.js 의 bottles 에 적습니다.
줄을 바꾸면 그대로 줄이 바뀝니다.`,
  },
  {
    id: 'letter-02',
    author: 'char2',
    title: '편지 제목',
    content: `병을 더 놓으려면 bottles 에 항목을 추가하세요.`,
  },
];
