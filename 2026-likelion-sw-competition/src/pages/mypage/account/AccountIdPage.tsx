/**
 * MYPG_006-02 · 마이보리수 > 회원정보 수정 > 아이디 변경
 * 본인 인증 → 인증번호 입력 → 변경 완료 를 한 페이지 안의 상태머신으로 처리한다.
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
type Step = 'verify' | 'code' | 'change' | 'done';

const STEP_LABELS = ['본인 인증', '인증번호 입력', '변경 완료'] as const;

const stepIndex = (step: Step) => (step === 'verify' ? 0 : step === 'code' ? 1 : 2);

const phoneSchema = z.object({
  phone: z.string().regex(/^01[0-9]-?\d{3,4}-?\d{4}$/, '휴대전화 번호 형식이 올바르지 않습니다.'),
});

const codeSchema = z.object({
  code: z.string().length(6, '인증번호 6자리를 입력해 주세요.'),
});

const idSchema = z.object({
  loginId: z
    .string()
    .min(4, '아이디는 4자 이상이어야 합니다.')
    .regex(/^[a-zA-Z0-9_]+$/, '영문·숫자·언더바만 사용할 수 있습니다.'),
});

type PhoneValues = z.infer<typeof phoneSchema>;
type CodeValues = z.infer<typeof codeSchema>;
type IdValues = z.infer<typeof idSchema>;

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

const AccountIdPage = () => {
  const [step, setStep] = useState<Step>('verify');
  const toast = useToast();

  const phoneForm = useForm<PhoneValues>({ resolver: zodResolver(phoneSchema), mode: 'onChange' });
  const codeForm = useForm<CodeValues>({ resolver: zodResolver(codeSchema), mode: 'onChange' });
  const idForm = useForm<IdValues>({ resolver: zodResolver(idSchema), mode: 'onChange' });

  const activeIndex = stepIndex(step);

  return (
    <PageLayout
      title="아이디 변경"
      description="전화번호 인증 후 변경할 아이디를 입력해 주세요."
      showTabBar={false}
    >
      <RequireAuth>
        <Steps aria-label="아이디 변경 진행 단계">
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
          <F.Form
            onSubmit={phoneForm.handleSubmit(() => {
              setStep('code');
              toast('인증번호를 보냈습니다. 데모에서는 아무 숫자 6자리나 입력하면 됩니다');
            })}
            noValidate
          >
            <F.Field>
              <F.Label htmlFor="phone">
                휴대전화 번호<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="phone"
                placeholder="번호를 입력해 주세요"
                $invalid={Boolean(phoneForm.formState.errors.phone)}
                {...phoneForm.register('phone')}
              />
              {phoneForm.formState.errors.phone && (
                <F.ErrorText>{phoneForm.formState.errors.phone.message}</F.ErrorText>
              )}
            </F.Field>
            <F.Actions>
              <Button type="submit" size="large" disabled={!phoneForm.formState.isValid}>
                인증 요청
              </Button>
            </F.Actions>
          </F.Form>
        )}

        {step === 'code' && (
          <F.Form onSubmit={codeForm.handleSubmit(() => setStep('change'))} noValidate>
            <F.InfoBox>입력하신 번호로 인증번호를 보냈습니다. 5:00 안에 입력해 주세요.</F.InfoBox>
            <F.Field>
              <F.Label htmlFor="code">
                인증번호<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="code"
                inputMode="numeric"
                placeholder="인증번호 6자리를 입력해 주세요"
                $invalid={Boolean(codeForm.formState.errors.code)}
                {...codeForm.register('code')}
              />
              {codeForm.formState.errors.code && (
                <F.ErrorText>{codeForm.formState.errors.code.message}</F.ErrorText>
              )}
            </F.Field>
            <F.Actions>
              <Button type="submit" size="large" disabled={!codeForm.formState.isValid}>
                확인
              </Button>
              <Button type="button" variant="outline" size="large" onClick={() => setStep('verify')}>
                번호 다시 입력
              </Button>
            </F.Actions>
          </F.Form>
        )}

        {step === 'change' && (
          <F.Form
            onSubmit={idForm.handleSubmit(() => {
              setStep('done');
              toast('아이디 변경이 완료되었습니다', 'success');
            })}
            noValidate
          >
            <F.Field>
              <F.Label htmlFor="loginId">
                아이디<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <F.Input
                id="loginId"
                autoComplete="username"
                placeholder="아이디를 입력해 주세요"
                $invalid={Boolean(idForm.formState.errors.loginId)}
                {...idForm.register('loginId')}
              />
              <F.Hint>영문·숫자·언더바 4자 이상</F.Hint>
              {idForm.formState.errors.loginId && (
                <F.ErrorText>{idForm.formState.errors.loginId.message}</F.ErrorText>
              )}
            </F.Field>
            <F.Actions>
              <Button type="submit" size="large" disabled={!idForm.formState.isValid}>
                변경하기
              </Button>
            </F.Actions>
          </F.Form>
        )}

        {step === 'done' && (
          <F.Form as="div">
            <F.InfoBox>아이디 변경이 완료되었습니다. 다음 로그인부터 새 아이디를 사용해 주세요.</F.InfoBox>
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

export default AccountIdPage;
