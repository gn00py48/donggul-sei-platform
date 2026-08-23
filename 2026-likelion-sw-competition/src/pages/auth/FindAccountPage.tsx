import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '@/components/common/Button';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useToast } from '@/stores/useToastStore';
import { MOCK_VERIFY_CODE, useVerifyTimer } from './useVerifyTimer';
import * as S from './Auth.styled';

/** 1단계 본인 인증 폼 — 비밀번호 찾기는 아이디 입력이 추가된다 */
const verifySchema = z.object({
  name: z.string().min(2, '이름을 입력해 주세요.'),
  loginId: z.string(),
  phone: z.string().regex(/^01[0-9]-?\d{3,4}-?\d{4}$/, '휴대전화 번호 형식이 올바르지 않습니다.'),
  verifyCode: z.string().length(6, '인증번호 6자리를 입력해 주세요.'),
});

/** 2단계 새 비밀번호 폼 (비밀번호 찾기 전용 · Figma 41:25593) */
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

/**
 * AUTH_003 · 아이디 찾기 (41:25560 → 41:25600) / AUTH_004 · 비밀번호 찾기 (41:25576 → 41:25593)
 * 두 화면 모두 「본인 인증 → 결과/재설정」 2단계로, 경로로 모드를 구분하는 한 페이지 상태머신이다.
 */
const FindAccountPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isResetMode = pathname === PATH.AUTH.RESET_PASSWORD;

  const toast = useToast();
  const timer = useVerifyTimer();

  /** 'verify' 본인 인증 → 'result' 아이디 결과 / 새 비밀번호 입력 */
  const [step, setStep] = useState<'verify' | 'result'>('verify');

  const verifyForm = useForm<VerifyValues>({
    resolver: zodResolver(verifySchema),
    mode: 'onChange',
    defaultValues: { loginId: '' },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
  });

  // 아이디 찾기 ↔ 비밀번호 찾기 전환 시 단계를 처음으로 되돌린다 (렌더 중 상태 보정 패턴)
  const [prevMode, setPrevMode] = useState(isResetMode);
  if (prevMode !== isResetMode) {
    setPrevMode(isResetMode);
    setStep('verify');
    timer.reset();
  }

  /** 인증번호가 맞아야 다음 단계(결과·재설정)로 넘어간다 — 실패 케이스도 안내 */
  const handleVerify = (values: VerifyValues) => {
    if (timer.expired) {
      toast('인증 시간이 초과되었습니다. 인증번호를 다시 요청해 주세요', 'warning');
      return;
    }
    if (values.verifyCode !== MOCK_VERIFY_CODE) {
      verifyForm.setError('verifyCode', {
        message: '인증번호가 일치하지 않습니다. 다시 확인해 주세요.',
      });
      toast('인증번호가 일치하지 않습니다', 'warning');
      return;
    }
    toast('본인 인증이 완료되었습니다', 'success');
    setStep('result');
  };

  /** 새 비밀번호 저장 → 로그인 화면으로 (AUTH_004 마지막 단계) */
  const handleResetPassword = () => {
    toast('비밀번호를 재설정했습니다. 새 비밀번호로 로그인해 주세요', 'success');
    navigate(PATH.AUTH.LOGIN);
  };

  const title = isResetMode ? '비밀번호 찾기' : '아이디 찾기';
  const description = isResetMode
    ? '인증절차를 통해 비밀번호를 재설정해보세요.'
    : '전화번호 인증을 통해 아이디를 찾아보세요.';

  return (
    <PageLayout title={title} description={description}>
      <S.FormArea>
        {step === 'verify' ? (
          /* ── 1단계 · 본인 인증 (41:25560 / 41:25576) ── */
          <F.Form onSubmit={verifyForm.handleSubmit(handleVerify)} noValidate>
            <F.Field>
              <F.Label htmlFor="name">이름</F.Label>
              <F.Input
                id="name"
                placeholder="이름을 입력해주세요."
                $invalid={Boolean(verifyForm.formState.errors.name)}
                {...verifyForm.register('name')}
              />
              {verifyForm.formState.errors.name && (
                <F.ErrorText>{verifyForm.formState.errors.name.message}</F.ErrorText>
              )}
            </F.Field>

            {/* 비밀번호 찾기만 아이디를 추가로 확인한다 */}
            {isResetMode && (
              <F.Field>
                <F.Label htmlFor="loginId">아이디</F.Label>
                <F.Input
                  id="loginId"
                  autoComplete="username"
                  placeholder="아이디를 입력해주세요."
                  {...verifyForm.register('loginId')}
                />
              </F.Field>
            )}

            <F.Field>
              <F.Label htmlFor="phone">휴대전화 번호</F.Label>
              <S.FieldRow>
                <F.Input
                  id="phone"
                  placeholder="번호를 입력해주세요."
                  $invalid={Boolean(verifyForm.formState.errors.phone)}
                  {...verifyForm.register('phone')}
                />
                <Button type="button" size="medium" onClick={timer.request}>
                  {timer.codeSent ? '재요청' : '인증 요청'}
                </Button>
              </S.FieldRow>
              {verifyForm.formState.errors.phone && (
                <F.ErrorText>{verifyForm.formState.errors.phone.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Field>
              <F.Label htmlFor="verifyCode">인증번호</F.Label>
              <F.Input
                id="verifyCode"
                inputMode="numeric"
                maxLength={6}
                placeholder="인증번호를 6자리를 입력해주세요."
                disabled={!timer.codeSent || timer.expired}
                $invalid={Boolean(verifyForm.formState.errors.verifyCode)}
                {...verifyForm.register('verifyCode')}
              />
              <F.Hint>
                {!timer.codeSent
                  ? '먼저 인증번호를 요청해 주세요.'
                  : timer.expired
                    ? '제한시간이 지났습니다. 인증번호를 다시 요청해 주세요.'
                    : `제한시간 ${timer.label} 안에 입력해 주세요.`}
              </F.Hint>
              {verifyForm.formState.errors.verifyCode && (
                <F.ErrorText>{verifyForm.formState.errors.verifyCode.message}</F.ErrorText>
              )}
            </F.Field>

            <S.Actions>
              <Button type="submit" size="large" disabled={!verifyForm.formState.isValid}>
                {title}
              </Button>
            </S.Actions>
          </F.Form>
        ) : isResetMode ? (
          /* ── 2단계 · 새 비밀번호 설정 (41:25593) ── */
          <F.Form onSubmit={passwordForm.handleSubmit(handleResetPassword)} noValidate>
            <F.Field>
              <F.Label htmlFor="password">비밀번호</F.Label>
              <F.Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="변경할 비밀번호를 입력해주세요."
                $invalid={Boolean(passwordForm.formState.errors.password)}
                {...passwordForm.register('password')}
              />
              <F.Hint>영문과 숫자를 포함해 8자 이상</F.Hint>
              {passwordForm.formState.errors.password && (
                <F.ErrorText>{passwordForm.formState.errors.password.message}</F.ErrorText>
              )}
            </F.Field>

            <F.Field>
              <F.Label htmlFor="passwordConfirm">비밀번호 확인</F.Label>
              <F.Input
                id="passwordConfirm"
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호를 다시 입력해주세요."
                $invalid={Boolean(passwordForm.formState.errors.passwordConfirm)}
                {...passwordForm.register('passwordConfirm')}
              />
              {passwordForm.formState.errors.passwordConfirm && (
                <F.ErrorText>{passwordForm.formState.errors.passwordConfirm.message}</F.ErrorText>
              )}
            </F.Field>

            <S.Actions>
              <Button type="submit" size="large" disabled={!passwordForm.formState.isValid}>
                비밀번호 재설정
              </Button>
            </S.Actions>
          </F.Form>
        ) : (
          /* ── 2단계 · 아이디 결과 (41:25600) ── */
          <>
            <S.ResultTitle>아이디를 찾았어요</S.ResultTitle>
            <S.ResultDesc>비밀번호를 잊으셨다면 ‘비밀번호 찾기’를 눌러주세요.</S.ResultDesc>
            <S.ResultBox>swai2026</S.ResultBox>

            <S.Actions>
              <Button as={Link} to={PATH.AUTH.LOGIN} size="large">
                로그인
              </Button>
              <Button as={Link} to={PATH.AUTH.RESET_PASSWORD} variant="outline" size="large">
                비밀번호 찾기
              </Button>
            </S.Actions>
          </>
        )}

        {step === 'verify' && (
          <S.LinksRight>
            <S.TextLink to={PATH.AUTH.LOGIN}>로그인</S.TextLink>
            <S.TextLink to={isResetMode ? PATH.AUTH.FIND_ID : PATH.AUTH.RESET_PASSWORD}>
              {isResetMode ? '아이디 찾기' : '비밀번호 찾기'}
            </S.TextLink>
          </S.LinksRight>
        )}
      </S.FormArea>
    </PageLayout>
  );
};

export default FindAccountPage;
