import { useToastStore } from '@/stores/useToastStore';

/**
 * 시연용 프로토타입에서 "실제로 되는" 동작을 흉내 내는 도우미들.
 * 서버가 없으므로 브라우저 안에서 끝나는 범위까지만 실제로 수행하고,
 * 그 결과를 토스트로 알려 사용자가 눌린 것을 알 수 있게 한다.
 */

const toast = (message: string, tone?: 'info' | 'success' | 'warning') =>
  useToastStore.getState().show(message, tone);

/** 목업 파일 내려받기 — 실제로 브라우저 다운로드가 일어난다 */
export const downloadMockFile = (fileName: string, body?: string) => {
  const text =
    body ??
    `${fileName}\n\n연화마당 프로토타입에서 생성한 예시 파일입니다.\n실제 서비스에서는 서버에 저장된 원본이 내려받아집니다.\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName.endsWith('.txt') ? fileName : `${fileName}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast(`${fileName} 내려받기를 시작했습니다`, 'success');
};

/** 현재 화면 주소 복사 — 실제로 클립보드에 들어간다 */
export const copyCurrentLink = async (label = '링크') => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast(`${label}를 복사했습니다`, 'success');
  } catch {
    toast('복사에 실패했습니다. 주소창에서 직접 복사해 주세요', 'warning');
  }
};

/** 서버 연동이 필요한 동작 — 무엇이 일어날지 안내만 한다 */
export const notifyMock = (message: string) => toast(message);
