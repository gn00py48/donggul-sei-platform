import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import styled from '@emotion/styled';
import { signup } from '@/apis/services';
import Button from '@/components/common/Button';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useToast } from '@/stores/useToastStore';
import { notifyMock } from '@/utils/prototype';
import { MOCK_VERIFY_CODE, useVerifyTimer } from './useVerifyTimer';
import * as S from './Auth.styled';

const AFFILIATIONS = ['초등학생', '중학생', '고등학생', '대학생', '교원', '학부모'];
/** 학생·교원은 별도 인증이 필요하다 */
const VERIFY_REQUIRED = ['초등학생', '중학생', '고등학생', '대학생', '교원'];

const schema = z
  .object({
    affiliation: z.string().min(1, '소속을 선택해 주세요.'),
    name: z.string().min(2, '이름을 2자 이상 입력해 주세요.'),
    loginId: z
      .string()
      .min(4, '아이디는 4자 이상이어야 합니다.')
      .regex(/^[a-zA-Z0-9_]+$/, '영문·숫자·언더바만 사용할 수 있습니다.'),
    password: z
      .string()
      .min(8, '비밀번호는 8자 이상이어야 합니다.')
      .regex(/[A-Za-z]/, '영문을 포함해 주세요.')
      .regex(/\d/, '숫자를 포함해 주세요.'),
    passwordConfirm: z.string(),
    phone: z.string().regex(/^01[0-9]-?\d{3,4}-?\d{4}$/, '휴대전화 번호 형식이 올바르지 않습니다.'),
    verifyCode: z.string().length(6, '인증번호 6자리를 입력해 주세요.'),
  })
  .refine((values) => values.password === values.passwordConfirm, {
    path: ['passwordConfirm'],
    message: '비밀번호가 일치하지 않습니다.',
  });

type FormValues = z.infer<typeof schema>;

/** Figma 회원가입은 2열 그리드 폼 — 좁은 화면에서는 1열로 접는다 */
const GridForm = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x8} ${({ theme }) => theme.spacing.x16};
  max-width: 64rem;
  margin: ${({ theme }) => theme.spacing.x10} auto 0;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const FullRow = styled.div`
  grid-column: 1 / -1;
`;

/** AUTH_002 · 회원 > 회원가입 (Figma 41:25607) */
const SignupPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const timer = useVerifyTimer();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isValid },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onChange' });

  const { mutate, isPending } = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      toast('회원가입이 완료되었습니다. 로그인해 주세요', 'success');
      navigate(PATH.AUTH.LOGIN);
    },
  });

  const affiliation = watch('affiliation');
  const needsVerify = VERIFY_REQUIRED.includes(affiliation ?? '');

  /** 인증번호 검증(만료·불일치) 후 가입 요청 — 실패 케이스도 안내한다 */
  const submit = (values: FormValues) => {
    if (timer.expired) {
      toast('인증 시간이 초과되었습니다. 인증번호를 다시 요청해 주세요', 'warning');
      return;
    }
    if (values.verifyCode !== MOCK_VERIFY_CODE) {
      setError('verifyCode', { message: '인증번호가 일치하지 않습니다. 다시 확인해 주세요.' });
      toast('인증번호가 일치하지 않습니다', 'warning');
      return;
    }
    mutate(values);
  };

  return (
    <PageLayout title="회원가입" description="SW교육원에서 제공하는 기능을 사용할 준비를 해보세요.">
      <GridForm onSubmit={handleSubmit(submit)} noValidate>
        <F.Field>
          <F.Label htmlFor="affiliation">소속</F.Label>
          <F.Select
            id="affiliation"
            $invalid={Boolean(errors.affiliation)}
            {...register('affiliation')}
          >
            <option value="">소속을 선택해 주세요</option>
            {AFFILIATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </F.Select>
          {errors.affiliation && <F.ErrorText>{errors.affiliation.message}</F.ErrorText>}
        </F.Field>

        {/* 학생/교원 인증 — 외부 기관 연동이 필요해 프로토타입에서는 안내만 한다 (Figma 우측 상단) */}
        <F.Field>
          <F.Label htmlFor="memberVerify">학생/교원 인증</F.Label>
          <S.FieldRow>
            <F.Input id="memberVerify" placeholder="학생/교원 인증" disabled={!needsVerify} />
            <Button
              type="button"
              variant="secondary"
              size="medium"
              disabled={!needsVerify}
              onClick={() =>
                notifyMock('실제 서비스에서는 재학·재직 인증 기관 확인 절차로 이동합니다')
              }
            >
              인증 요청
            </Button>
          </S.FieldRow>
          {needsVerify && <F.Hint>선택하신 소속은 재학·재직 인증이 필요합니다.</F.Hint>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="name">이름</F.Label>
          <F.Input
            id="name"
            placeholder="이름을 입력해주세요."
            $invalid={Boolean(errors.name)}
            {...register('name')}
          />
          {errors.name && <F.ErrorText>{errors.name.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="loginId">아이디</F.Label>
          <F.Input
            id="loginId"
            autoComplete="username"
            placeholder="아이디를 입력해주세요."
            $invalid={Boolean(errors.loginId)}
            {...register('loginId')}
          />
          <F.Hint>영문·숫자·언더바 4자 이상</F.Hint>
          {errors.loginId && <F.ErrorText>{errors.loginId.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="password">비밀번호</F.Label>
          <F.Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="비밀번호를 입력해주세요."
            $invalid={Boolean(errors.password)}
            {...register('password')}
          />
          <F.Hint>영문과 숫자를 포함해 8자 이상</F.Hint>
          {errors.password && <F.ErrorText>{errors.password.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="passwordConfirm">비밀번호 확인</F.Label>
          <F.Input
            id="passwordConfirm"
            type="password"
            autoComplete="new-password"
            placeholder="비밀번호를 다시 입력해주세요."
            $invalid={Boolean(errors.passwordConfirm)}
            {...register('passwordConfirm')}
          />
          {errors.passwordConfirm && <F.ErrorText>{errors.passwordConfirm.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="phone">휴대전화 번호</F.Label>
          <S.FieldRow>
            <F.Input
              id="phone"
              placeholder="번호를 입력해주세요."
              $invalid={Boolean(errors.phone)}
              {...register('phone')}
            />
            <Button type="button" size="medium" onClick={timer.request}>
              {timer.codeSent ? '재요청' : '인증 요청'}
            </Button>
          </S.FieldRow>
          {errors.phone && <F.ErrorText>{errors.phone.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="verifyCode">인증번호</F.Label>
          <F.Input
            id="verifyCode"
            inputMode="numeric"
            maxLength={6}
            placeholder="인증번호를 6자리를 입력해주세요."
            disabled={!timer.codeSent || timer.expired}
            $invalid={Boolean(errors.verifyCode)}
            {...register('verifyCode')}
          />
          <F.Hint>
            {!timer.codeSent
              ? '먼저 인증번호를 요청해 주세요.'
              : timer.expired
                ? '제한시간이 지났습니다. 인증번호를 다시 요청해 주세요.'
                : `제한시간 ${timer.label} 안에 입력해 주세요.`}
          </F.Hint>
          {errors.verifyCode && <F.ErrorText>{errors.verifyCode.message}</F.ErrorText>}
        </F.Field>

        <FullRow>
          <S.Actions>
            <Button type="submit" size="large" disabled={!isValid || isPending}>
              {isPending ? '가입 중…' : '가입하기'}
            </Button>
          </S.Actions>
        </FullRow>
      </GridForm>
    </PageLayout>
  );
};

export default SignupPage;
