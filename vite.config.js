import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 등 하위 경로에 배포할 때는 base를 './' 로 두면 상대 경로로 빌드됩니다.
export default defineConfig({
  base: './',
  plugins: [react()],
});
