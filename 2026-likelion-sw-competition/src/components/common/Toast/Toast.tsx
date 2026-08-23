import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { useToastStore, type ToastTone } from '@/stores/useToastStore';

const Stack = styled.div`
  position: fixed;
  left: 50%;
  bottom: ${({ theme }) => theme.spacing.x10};
  z-index: ${({ theme }) => theme.zIndex.toast};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  transform: translateX(-50%);
  pointer-events: none;
`;

const Item = styled.output<{ $tone: ToastTone }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  max-width: 90vw;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x6};
  border-radius: ${({ theme }) => theme.radius.pill};
  box-shadow: ${({ theme }) => theme.shadow.dropdown};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  background-color: ${({ theme, $tone }) =>
    $tone === 'success'
      ? theme.colors.success
      : $tone === 'warning'
        ? theme.colors.warning
        : theme.colors.primaryDark};
  animation: toast-in 0.18s ease-out;

  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translateY(0.5rem);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** 하단 토스트 알림 영역. RootLayout 에 한 번만 올린다 */
const Toaster = () => {
  const toasts = useToastStore((state) => state.toasts);

  if (toasts.length === 0) return null;

  return createPortal(
    <Stack aria-live="polite">
      {toasts.map((toast) => (
        <Item key={toast.id} $tone={toast.tone}>
          {toast.message}
        </Item>
      ))}
    </Stack>,
    document.body,
  );
};

export default Toaster;
