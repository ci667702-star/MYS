/**
 * ==================================================================
 *  characters.js — 캐릭터
 * ==================================================================
 *  객체의 key 가 캐릭터 id 입니다. story.js 에서 speaker: 'char1' 처럼 부릅니다.
 *  캐릭터는 몇 명이든 추가할 수 있고, 인물 소개 화면에는 적힌 순서대로 나옵니다.
 *  아래 두 칸(char1, char2)은 빈 틀입니다. id 와 내용을 마음대로 바꾸세요.
 *
 *  필드 (name 외에는 전부 선택)
 *  ------------------------------------------------------------------
 *  name              대사 창 이름표, 목록에 쓰는 이름
 *  fullName          인물 소개 화면의 큰 이름 (없으면 name)
 *  subName           인물 소개 화면의 작은 보조 이름 (영문 이름, 별명 등)
 *  color             이름표 색 (CSS 색상)
 *  standing          표정 이름 → 스탠딩 이미지 경로. 표정 이름은 자유
 *  defaultExpression 기본 표정 이름
 *  face              표정 이름 → 얼굴 이미지 (초상화 창). 없으면 스탠딩에서 잘라 씀
 *  faceCrop          face 가 없을 때 스탠딩의 어디를 확대할지 { x, y, zoom }
 *  scale             스탠딩 크기 배율 (1 = 장면 창 높이에 맞춤)
 *  offsetY           스탠딩을 아래로 내리는 정도 (%)
 *  float             true 면 물속처럼 천천히 위아래로 흔들림
 *  voiceBlip         대사가 찍힐 때 나는 짧은 소리 경로
 *  profile           인물 소개 화면 내용
 *    image           소개 화면 전용 그림 (없으면 기본 표정 스탠딩)
 *    quote           대표 대사 한 줄
 *    description     소개 글 (백틱 ` ` 으로 감싸면 줄바꿈 가능)
 *    fields          [{ label, value }] 프로필 표. 항목 수 자유
 *    tags            특징 단어 목록
 *    relation        [{ target: 캐릭터 id, text }] 다른 캐릭터와의 관계
 *
 *  이미지가 없거나 경로가 틀려도 화면은 깨지지 않고 빈 실루엣이 나옵니다.
 * ==================================================================
 */

export const characters = {
  char1: {
    name: '캐릭터 1',
    color: '#9fe7ff',
    standing: {
      default: '', // 예) 'characters/char1/default.png'
    },
    defaultExpression: 'default',
    face: {},
    faceCrop: { x: 50, y: 22, zoom: 1.8 },
    scale: 1,
    offsetY: 0,
    float: false,
    profile: {
      quote: '',
      description: '',
      fields: [{ label: '나이', value: '' }],
      tags: [],
      relation: [],
    },
  },

  char2: {
    name: '캐릭터 2',
    color: '#ffd37a',
    standing: {
      default: '',
    },
    defaultExpression: 'default',
    face: {},
    faceCrop: { x: 50, y: 22, zoom: 1.8 },
    scale: 1,
    offsetY: 0,
    float: false,
    profile: {
      quote: '',
      description: '',
      fields: [{ label: '나이', value: '' }],
      tags: [],
      relation: [],
    },
  },
};
