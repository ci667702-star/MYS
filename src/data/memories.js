/*
 * ==================================================================
 *  memories.js — 편지 화면
 * ==================================================================
 *  편지 화면에는 유리병이 떠 있고, 병을 누르면 안에 든 편지가 열립니다.
 *  이 화면이 필요 없으면 site.js 의 menu 에서 'bottles' 줄을 지우세요.
 *
 *  이 파일은 두 부분으로 나뉩니다.
 *   1) bottleAuthors : 편지를 보내는 사람 목록
 *   2) bottles       : 편지(병) 목록
 * ==================================================================
 */

// 1) 편지를 보내는 사람
//    맨 앞 이름표(char1, char2)는 영어 소문자와 숫자로 짓고, 아래 편지의 author 에 씁니다.
//     label     : 왼쪽 목록에 보이는 이름
//     character : (필요할 때만) characters.js 의 캐릭터 이름표. 적으면 편지 끝에 그 캐릭터 이름이 서명됩니다
//     glass     : 유리병 색
//     paper     : 병 속에 보이는 종이 색
//     theme     : (필요할 때만) 편지 창 색. theme.js 의 테마 이름 (안 적으면 paperTheme)
export const bottleAuthors = {
  char1: {
    label: '캐릭터 1',
    character: 'char1',
    glass: '#94c3b3',
    paper: '#f2ebd9',
  },
  char2: {
    label: '캐릭터 2',
    character: 'char2',
    glass: '#cc9961',
    paper: '#f2ebd9',
  },
};

// 2) 편지 목록. 적힌 순서대로 병이 나타납니다.
//    편지를 추가하려면 { ... }, 덩어리를 복사해서 붙여 넣고 내용을 바꾸세요.
//     id          : 편지마다 다른 이름표 (영어, 숫자, - 로. 겹치면 안 됩니다)
//     author      : 보낸 사람 (위 bottleAuthors 의 이름표)
//     title       : 편지 제목. 병 아래와 편지 창 위쪽 띠에 나옵니다
//     content     : 편지 내용. ` ` 로 감싸면 쓴 그대로 줄이 바뀝니다
//
//    필요할 때만 쓰는 것
//     date        : 편지 맨 위 작은 글씨 (날짜 등).  예) date: '3월 2일',
//     image       : 편지 안에 넣을 그림 경로
//     bottleImage : 기본 유리병 그림 대신 쓸 병 그림 경로
//     position    : 병 위치를 직접 정할 때. 화면 왼쪽 위가 0, 오른쪽 아래가 100  예) position: { x: 30, y: 60 },
//                   안 적으면 알아서 자리를 잡습니다
//     size        : 병 크기 배율 (기본 1, 크게 1.3, 작게 0.8)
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
