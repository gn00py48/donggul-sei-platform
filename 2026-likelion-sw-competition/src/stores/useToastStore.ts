import { create } from 'zustand';

export type ToastTone = 'info' | 'success' | 'warning';

export interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastState {
  toasts: Toast[];
  show: (message: string, tone?: ToastTone) => void;
  dismiss: (id: number) => void;
}

let seq = 0;

/**
 * 화면 하단에 잠깐 떠오르는 알림.
 *
 * 시연용 프로토타입이라 서버가 없는 동작(좋아요·공유·다운로드·신청 등)이 많은데,
 * 아무 반응이 없으면 "눌러도 안 된다"로 보인다. 실제로 무슨 일이 일어났는지
 * 한 줄로 알려주는 공용 장치다.
 */
export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  show: (message, tone = 'info') => {
    const id = ++seq;
    set((state) => ({ toasts: [...state.toasts, { id, message, tone }] }));
    window.setTimeout(
      () => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
      2600,
    );
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

/** 컴포넌트에서 쓰는 단축 훅 — `const toast = useToast(); toast('저장했습니다', 'success')` */
export const useToast = () => useToastStore((state) => state.show);
