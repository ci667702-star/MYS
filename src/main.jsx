/*
 * 사이트가 처음 열릴 때 가장 먼저 실행되는 파일입니다. 고칠 필요가 없습니다.
 * 스타일 파일을 불러오고, 작업 중(npm run dev)일 때는 data 파일에 오타가 없는지 검사합니다.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/animation.css';
import './styles/visual-novel.css';
import './styles/pages.css';
import './styles/skin.css';

if (import.meta.env.DEV) {
  import('./utils/validateData.js').then(({ validateData }) => validateData());
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
