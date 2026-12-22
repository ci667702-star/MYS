import TitlePage from './TitlePage.jsx';
import StoryPage from './StoryPage.jsx';
import BottlesPage from './BottlesPage.jsx';
import CharactersPage from './CharactersPage.jsx';
import RelationshipPage from './RelationshipPage.jsx';
import EndingPage from './EndingPage.jsx';
import EndingsPage from './EndingsPage.jsx';

/**
 * 화면 목록입니다. 왼쪽 이름(title, story …)이 주소창의 #/이름 이 되고,
 * site.js 의 menu 에 적는 page 도 이 이름 중 하나여야 합니다.
 * 새 화면을 직접 만들 때만 여기에 한 줄 추가합니다. (개발을 아는 사람용)
 */
export const pages = {
  title: { component: TitlePage },
  story: { component: StoryPage },
  bottles: { component: BottlesPage },
  characters: { component: CharactersPage },
  relationship: { component: RelationshipPage },
  endings: { component: EndingsPage },
  ending: { component: EndingPage },
};
