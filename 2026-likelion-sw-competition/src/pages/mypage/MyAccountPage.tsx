/** MYPG_006 · 마이보리수 > 회원정보 수정 */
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
import { useAuthStore } from '@/stores/useAuthStore';
import { useToast } from '@/stores/useToastStore';

/** 프로토타입 표시용 아이디 — 실제로는 서버 프로필에서 내려온다 */
const MOCK_LOGIN_ID = 'abc12345678';

const schema = z.object({
  name: z.string().min(2, '이름을 2자 이상 입력해 주세요.'),
});

type FormValues = z.infer<typeof schema>;

/** 읽기 전용 입력 + 「변경」 버튼을 한 줄로 묶는다 */
const ControlRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const MyAccountPage = () => {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const accessToken = useAuthStore((state) => state.accessToken);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    values: { name: user?.name ?? '' },
  });

  const onSubmit = (values: FormValues) => {
    if (!user || !accessToken) return;
    login({ ...user, name: values.name }, accessToken);
    toast('회원정보가 저장되었습니다', 'success');
  };

  return (
    <PageLayout title="회원정보 수정" description="이름·소속·아이디·비밀번호를 변경할 수 있습니다.">
      <RequireAuth>
        <F.Form onSubmit={handleSubmit(onSubmit)} noValidate>
          {isSubmitSuccessful && <F.InfoBox>회원정보가 저장되었습니다.</F.InfoBox>}

          <F.Field>
            <F.Label htmlFor="name">
              이름<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Input id="name" $invalid={Boolean(errors.name)} {...register('name')} />
            {errors.name && <F.ErrorText>{errors.name.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="affiliation">소속</F.Label>
            <ControlRow>
              <F.Input id="affiliation" value={user?.affiliation ?? ''} readOnly />
              <Button
                as={Link}
                to={PATH.MYPG.ACCOUNT_AFFILIATION}
                type="button"
                variant="outline"
                size="medium"
              >
                변경
              </Button>
            </ControlRow>
            <F.Hint>학생·교원 소속은 변경 시 추가 인증이 필요합니다.</F.Hint>
          </F.Field>

          <F.Field>
            <F.Label htmlFor="loginId">아이디</F.Label>
            <ControlRow>
              <F.Input id="loginId" value={MOCK_LOGIN_ID} readOnly />
              <Button
                as={Link}
                to={PATH.MYPG.ACCOUNT_ID}
                type="button"
                variant="outline"
                size="medium"
              >
                변경
              </Button>
            </ControlRow>
            <F.Hint>아이디 변경은 휴대전화 본인 인증 후 진행됩니다.</F.Hint>
          </F.Field>

          <F.Field>
            <F.Label htmlFor="password">비밀번호</F.Label>
            <ControlRow>
              <F.Input id="password" type="password" value="**********" readOnly />
              <Button
                as={Link}
                to={PATH.MYPG.ACCOUNT_PASSWORD}
                type="button"
                variant="outline"
                size="medium"
              >
                변경
              </Button>
            </ControlRow>
            <F.Hint>비밀번호 변경은 본인 인증 후 진행됩니다.</F.Hint>
          </F.Field>

          <F.Actions>
            <Button type="submit" size="large" disabled={!isValid}>
              저장하기
            </Button>
          </F.Actions>
        </F.Form>
      </RequireAuth>
    </PageLayout>
  );
};

export default MyAccountPage;
