/**
 * MYPG_006-03 · 마이보리수 > 회원정보 수정 > 비밀번호 변경
 * 본인 인증 → 새 비밀번호 → 변경 완료 를 한 페이지 안의 상태머신으로 처리한다.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import RequireAuth from '@/components/common/RequireAuth';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useToast } from '@/stores/useToastStore';

/** 진행 단계 — done 은 마지막 스텝(변경 완료)의 종료 상태 */
type Step = 'verify' | 'password' | 'done';

const STEP_LABELS = ['본인 인증', '새 비밀번호', '변경 완료'] as const;

const stepIndex = (step: Step) => (step === 'verify' ? 0 : step === 'password' ? 1 : 2);

const verifySchema = z.object({
  loginId: z.string().min(4, '아이디를 입력해 주세요.'),
  phone: z.string().regex(/^01[0-9]-?\d{3,4}-?\d{4}$/, '휴대전화 번호 형식이 올바르지 않습니다.'),
  code: z.string().length(6, '인증번호 6자리를 입력해 주세요.'),
});

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, '비밀번호는 8자 이상이어야 합니다.')
      .regex(/[A-Za-z]/, '영문을 포함해 주세요.')
      .regex(/\d/, '숫자를 포함해 주세요.'),
    passwordConfirm: z.string(),
  })
  .refine((values) => values.password === values.passwordConfirm, {
    path: ['passwordConfirm'],
    message: '비밀번호가 일치하지 않습니다.',
  });

type VerifyValues = z.infer<typeof verifySchema>;
type PasswordValues = z.infer<typeof passwordSchema>;

/* ── 스텝 인디케이터 ── */

const Steps = styled.ol`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

const StepItem = styled.li<{ $state: 'done' | 'active' | 'todo' }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};

  span:first-of-type {
    ${({ theme }) => theme.typography.body03Semibold};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 50%;
    background-color: ${({ theme, $state }) =>
      $state === 'active'
        ? theme.colors.primary
        : $state === 'done'
          ? theme.colors.primaryBg
          : theme.colors.surfaceMuted};
    color: ${({ theme, $state }) =>
      $state === 'active'
        ? theme.colors.textOnPrimary
        : $state === 'done'
          ? theme.colors.primaryDark
          : theme.colors.textTertiary};
  }

  span:last-of-type {
    ${({ theme }) => theme.typography.body02Semibold};
    color: ${({ theme, $state }) =>
      $state === 'todo' ? theme.colors.textTertiary : theme.colors.textPrimary};
  }
`;

const StepDivider = styled.span`
  width: 1.5rem;
  height: 1px;
  background-color: ${({ theme }) => theme.colors.borderSubtle};
`;

/** 입력 + 「인증 요청」 버튼을 한 줄로 묶는다 */
const ControlRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const AccountPasswordPage = () => {
  const [step, setStep] = useState<Step>('verify');
  const [codeSent, setCodeSent] = useState(false);
  const toast = useToast();

  const verifyForm = useForm<VerifyValues>({
    resolver: zodResolver(verifySchema),
    mode: 'onChange',
  });
  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
  });

  const phone = verifyForm.watch('phone');
  const activeIndex = stepIndex(step);

  return (
    <PageLayout
      title="비밀번호 변경"
      description="인증 절차 후 변경할 비밀번호를 입력해 주세요."
      showTabBar={false}
    >
      <RequireAuth>
        <Steps aria-label="비밀번호 변경 진행 단계">
          {STEP_LABELS.map((label, index) => (
            <StepItem
              key={label}
              $state={index === activeIndex ? 'active' : index < activeIndex ? 'done' : 'todo'}
              aria-current={index === activeIndex ? 'step' : undefined}
            >
              <span aria-hidden>{index + 1}</span>
              <span>{label}</span>
              {index < STEP_LABELS.length - 1 && <StepDivider aria-hidden />}
            </StepItem>
          ))}
        </Steps>

        {step === 'verify' && (
          <F.Form onSubmit={verifyForm.handleSubmit(() => setStep('password'))} noValidate>
            <F.Field>
              <F.Label htmlFor="loginId">
                아이디<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="loginId"
                autoComplete="username"
                placeholder="아이디를 입력해 주세요"
                $invalid={Boolean(verifyForm.formState.errors.loginId)}
                {...verifyForm.register('loginId')}
              />
              {verifyForm.formState.errors.loginId && (
                <F.ErrorText>{verifyForm.formState.errors.loginId.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Field>
              <F.Label htmlFor="phone">
                휴대전화 번호<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <ControlRow>
                <F.Input
                  id="phone"
                  placeholder="번호를 입력해 주세요"
                  $invalid={Boolean(verifyForm.formState.errors.phone)}
                  {...verifyForm.register('phone')}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="medium"
                  disabled={!phone || Boolean(verifyForm.formState.errors.phone) || codeSent}
                  onClick={() => {
                    setCodeSent(true);
                    toast('인증번호를 보냈습니다. 데모에서는 아무 숫자 6자리나 입력하면 됩니다');
                  }}
                >
                  인증 요청
                </Button>
              </ControlRow>
              {verifyForm.formState.errors.phone && (
                <F.ErrorText>{verifyForm.formState.errors.phone.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Field>
              <F.Label htmlFor="code">
                인증번호<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="code"
                inputMode="numeric"
                placeholder="인증번호 6자리를 입력해 주세요"
                disabled={!codeSent}
                $invalid={Boolean(verifyForm.formState.errors.code)}
                {...verifyForm.register('code')}
              />
              {codeSent && <F.Hint>남은 시간 5:00 · 인증번호가 오지 않으면 다시 요청해 주세요.</F.Hint>}
              {verifyForm.formState.errors.code && (
                <F.ErrorText>{verifyForm.formState.errors.code.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Actions>
              <Button type="submit" size="large" disabled={!verifyForm.formState.isValid}>
                다음
              </Button>
            </F.Actions>
          </F.Form>
        )}

        {step === 'password' && (
          <F.Form
            onSubmit={passwordForm.handleSubmit(() => {
              setStep('done');
              toast('비밀번호 변경이 완료되었습니다', 'success');
            })}
            noValidate
          >
            <F.Field>
              <F.Label htmlFor="password">
                비밀번호<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호를 입력해 주세요"
                $invalid={Boolean(passwordForm.formState.errors.password)}
                {...passwordForm.register('password')}
              />
              <F.Hint>영문과 숫자를 포함해 8자 이상</F.Hint>
              {passwordForm.formState.errors.password && (
                <F.ErrorText>{passwordForm.formState.errors.password.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Field>
              <F.Label htmlFor="passwordConfirm">
                비밀번호 확인<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="passwordConfirm"
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호를 다시 입력해 주세요"
                $invalid={Boolean(passwordForm.formState.errors.passwordConfirm)}
                {...passwordForm.register('passwordConfirm')}
              />
              {passwordForm.formState.errors.passwordConfirm && (
                <F.ErrorText>{passwordForm.formState.errors.passwordConfirm.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Actions>
              <Button type="submit" size="large" disabled={!passwordForm.formState.isValid}>
                변경하기
              </Button>
            </F.Actions>
          </F.Form>
        )}

        {step === 'done' && (
          <F.Form as="div">
            <F.InfoBox>비밀번호 변경이 완료되었습니다. 다음 로그인부터 새 비밀번호를 사용해 주세요.</F.InfoBox>
            <F.Actions>
              <Button as={Link} to={PATH.MYPG.ACCOUNT} size="large">
                회원정보 수정으로 돌아가기
              </Button>
            </F.Actions>
          </F.Form>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default AccountPasswordPage;
