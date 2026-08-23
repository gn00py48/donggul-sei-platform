import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: rgba(17, 17, 17, 0.45);
`;

const Panel = styled.div`
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  width: 100%;
  max-width: 24rem;
  padding: ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.xl};
  box-shadow: ${({ theme }) => theme.shadow.dropdown};
  text-align: center;
`;

const Message = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Desc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
  width: 100%;

  button {
    flex: 1;
  }
`;

interface ModalProps {
  open: boolean;
  message: string;
  description?: string;
  /** 확인 버튼 문구 */
  confirmLabel?: string;
  /** 지정하면 취소 버튼이 함께 노출된다 (확인 다이얼로그) */
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  children?: ReactNode;
}

/** 완료 알림 · 확인 다이얼로그 공통 모달 (Figma 관리자 화면의 완료 모달 기준) */
const Modal = ({
  open,
  message,
  description,
  confirmLabel = '닫기',
  cancelLabel,
  onConfirm,
  onCancel,
  children,
}: ModalProps) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') (onCancel ?? onConfirm)();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onCancel, onConfirm]);

  if (!open) return null;

  return createPortal(
    <Overlay onClick={() => (onCancel ?? onConfirm)()}>
      <Panel role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <Message>{message}</Message>
        {description && <Desc>{description}</Desc>}
        {children}
        <Actions>
          {cancelLabel && onCancel && (
            <Button type="button" variant="outline" size="large" onClick={onCancel}>
              {cancelLabel}
            </Button>
          )}
          <Button type="button" size="large" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </Actions>
      </Panel>
    </Overlay>,
    document.body,
  );
};

export default Modal;
