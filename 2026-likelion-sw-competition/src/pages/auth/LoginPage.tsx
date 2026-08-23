import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { login as loginRequest } from '@/apis/services';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useToast } from '@/stores/useToastStore';
import * as S from './Auth.styled';

const schema = z.object({
  loginId: z.string().min(1, '아이디를 입력해 주세요.'),
  password: z.string().min(1, '비밀번호를 입력해 주세요.'),
});

type FormValues = z.infer<typeof schema>;

/**
 * AUTH_001 · 회원 > 로그인 (Figma 41:25545)
 * 배너 + 중앙 정렬 폼 + 소셜 로그인. 소셜 로그인은 프로토타입이라 안내만 띄운다.
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const setAuth = useAuthStore((state) => state.login);
  const redirect = searchParams.get('redirect') ?? PATH.HOME;
  const [notice, setNotice] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onChange' });

  const { mutate, isPending, isError } = useMutation({
    mutationFn: loginRequest,
    onSuccess: (result) => {
      setAuth(result.user, result.accessToken);
      toast(`${result.user.name}님, 환영합니다`, 'success');
      navigate(redirect, { replace: true });
    },
  });

  return (
    <PageLayout title="로그인" description="SW교육원에서 제공하는 기능을 로그인 후 사용해보세요.">
      <S.FormArea>
        <F.Form onSubmit={handleSubmit((values) => mutate(values))} noValidate>
          {isError && <F.ErrorText>아이디 또는 비밀번호를 확인해 주세요.</F.ErrorText>}

          <F.Field>
            <F.Label htmlFor="loginId">아이디</F.Label>
            <F.Input
              id="loginId"
              autoComplete="username"
              placeholder="아이디를 입력해주세요."
              $invalid={Boolean(errors.loginId)}
              {...register('loginId')}
            />
            {errors.loginId && <F.ErrorText>{errors.loginId.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="password">비밀번호</F.Label>
            <F.Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호를 입력해주세요."
              $invalid={Boolean(errors.password)}
              {...register('password')}
            />
            {errors.password && <F.ErrorText>{errors.password.message}</F.ErrorText>}
            {/* Figma 는 찾기 링크를 비밀번호 입력 아래 오른쪽에 둔다 */}
            <S.LinksRight>
              <S.TextLink to={PATH.AUTH.FIND_ID}>아이디 찾기</S.TextLink>
              <S.TextLink to={PATH.AUTH.RESET_PASSWORD}>비밀번호 찾기</S.TextLink>
            </S.LinksRight>
          </F.Field>

          <Button type="submit" size="large" fullWidth disabled={!isValid || isPending}>
            {isPending ? '로그인 중…' : '로그인'}
          </Button>
        </F.Form>

        <S.Divider>또는</S.Divider>
        <S.SocialList>
          {/* 프로토타입 — 실제 OAuth 연동 전까지는 안내만 표시한다 */}
          <S.SocialButton type="button" $brand="kakao" onClick={() => setNotice(true)}>
            카카오로 시작하기
          </S.SocialButton>
          <S.SocialButton type="button" $brand="naver" onClick={() => setNotice(true)}>
            네이버로 시작하기
          </S.SocialButton>
        </S.SocialList>

        <S.CenterLink to={PATH.AUTH.SIGNUP}>아직 회원이 아니신가요?</S.CenterLink>
      </S.FormArea>

      <Modal
        open={notice}
        message="소셜 로그인은 준비 중입니다"
        description="프로토타입에서는 아이디·비밀번호 로그인만 이용할 수 있습니다."
        onConfirm={() => setNotice(false)}
      />
    </PageLayout>
  );
};

export default LoginPage;
