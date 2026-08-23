import { useEffect, useState } from 'react';
import { useToast } from '@/stores/useToastStore';

/** 시연용 인증번호 — 발송 대신 토스트로 알려 심사위원이 바로 입력해 볼 수 있게 한다 */
export const MOCK_VERIFY_CODE = '123456';

/**
 * 휴대전화 인증번호 요청 타이머.
 * 「인증 요청」을 누르면 실제로 5분 카운트다운이 돌고, 0이 되면 만료 처리된다.
 * 재요청하면 타이머가 처음부터 다시 돈다.
 */
export const useVerifyTimer = (seconds = 300) => {
  const toast = useToast();
  /** null = 아직 요청 전 · 0 = 만료 */
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (remaining === null || remaining <= 0) return undefined;
    const timer = window.setInterval(
      () => setRemaining((prev) => (prev === null ? null : Math.max(0, prev - 1))),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [remaining]);

  const request = () => {
    setRemaining(seconds);
    toast(`인증번호 [${MOCK_VERIFY_CODE}] 를 보냈습니다 (시연용)`, 'success');
  };

  const reset = () => setRemaining(null);

  const codeSent = remaining !== null;
  const expired = remaining === 0;
  const label =
    remaining === null
      ? ''
      : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;

  return { codeSent, expired, label, request, reset };
};
