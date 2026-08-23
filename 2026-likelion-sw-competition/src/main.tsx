import '@fontsource-variable/noto-sans-kr';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('#root 엘리먼트를 찾을 수 없습니다.');

/** 개발 환경에서만 MSW 목업 서버를 띄우고, 준비된 뒤에 앱을 렌더링한다 */
const startMockServer = async () => {
  if (!import.meta.env.DEV) return;

  const { worker } = await import('@/mocks/browser');
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: '/mockServiceWorker.js' },
  });
};

void startMockServer().then(() => {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
