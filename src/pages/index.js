import TitlePage from './TitlePage.jsx';
import StoryPage from './StoryPage.jsx';
import BottlesPage from './BottlesPage.jsx';
import CharactersPage from './CharactersPage.jsx';
import RelationshipPage from './RelationshipPage.jsx';
import EndingPage from './EndingPage.jsx';
import EndingsPage from './EndingsPage.jsx';

/**
 * 페이지 등록표. key 가 주소(#/key)와 navigate('key') 에 쓰이는 이름입니다.
 * site.js 의 menu[].page 도 이 key 중 하나를 적어야 합니다.
 *
 * nav: 'default' 면 상단 메뉴 표시, 'none' 이면 페이지가 직접 UI 를 그림
 */
export const pages = {
  title: { component: TitlePage, nav: 'none' },
  story: { component: StoryPage, nav: 'none' },
  bottles: { component: BottlesPage, nav: 'default' },
  characters: { component: CharactersPage, nav: 'default' },
  relationship: { component: RelationshipPage, nav: 'default' },
  endings: { component: EndingsPage, nav: 'default' },
  ending: { component: EndingPage, nav: 'none' },
};
