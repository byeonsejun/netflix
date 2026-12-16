import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Vercel·Netlify에 이미 REACT_APP_API_KEY 로 저장된 키를 이름 바꾸지 않고 그대로 읽는다.
  envPrefix: ['VITE_', 'REACT_APP_'],
  // CRA 시절 배포 설정(출력 폴더 build)을 그대로 쓰기 위해 dist 대신 build 로 낸다.
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { environment: 'node' },
});
