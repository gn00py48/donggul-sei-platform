/** MYPG_006-01 · 마이보리수 > 회원정보 수정 > 소속 변경 */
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
import { useAuthStore } from '@/stores/useAuthStore';
import { useToast } from '@/stores/useToastStore';

const AFFILIATIONS = ['초등학생', '중학생', '고등학생', '대학생', '교원', '학부모'];
/** 학생·교원은 재학·재직 인증이 필요하다 */
const VERIFY_REQUIRED = ['초등학생', '중학생', '고등학생', '대학생', '교원'];

const schema = z.object({
  affiliation: z.string().min(1, '소속을 선택해 주세요.'),
  organization: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

/** 입력 + 「인증 요청」 버튼을 한 줄로 묶는다 */
const ControlRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const AccountAffiliationPage = () => {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const accessToken = useAuthStore((state) => state.accessToken);
  const toast = useToast();

  /** 학생·교원 인증 완료 여부 (프로토타입에서는 인증 요청 즉시 완료 처리) */
  const [verified, setVerified] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { affiliation: user?.affiliation ?? '', organization: '' },
  });

  const affiliation = watch('affiliation');
  const organization = watch('organization');
  const needsVerify = VERIFY_REQUIRED.includes(affiliation ?? '');

  const onSubmit = (values: FormValues) => {
    if (!user || !accessToken) return;
    login({ ...user, affiliation: values.affiliation }, accessToken);
    toast('소속이 변경되었습니다', 'success');
  };

  return (
    <PageLayout
      title="소속 변경"
      description="변경하고자 하는 소속을 선택해 주세요."
      showTabBar={false}
    >
      <RequireAuth>
        <F.Form onSubmit={handleSubmit(onSubmit)} noValidate>
          {isSubmitSuccessful && <F.InfoBox>소속이 변경되었습니다.</F.InfoBox>}

          <F.Field>
            <F.Label htmlFor="affiliation">
              소속<F.Required aria-hidden>*</F.Required>
            </F.Label>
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

          {needsVerify && (
            <F.Field>
              <F.Label htmlFor="organization">
                학생/교원 인증<F.Required aria-hidden>*</F.Required>
              </F.Label>
              <ControlRow>
                <F.Input
                  id="organization"
                  placeholder="학교(기관)명을 입력해 주세요"
                  {...register('organization')}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="medium"
                  disabled={!organization || verified}
                  onClick={() => {
                    setVerified(true);
                    toast('학생/교원 인증이 완료되었습니다', 'success');
                  }}
                >
                  인증 요청
                </Button>
              </ControlRow>
              {verified ? (
                <F.Hint>인증이 완료되었습니다.</F.Hint>
              ) : (
                <F.Hint>학생/교원일 시 추가 인증해 주세요.</F.Hint>
              )}
            </F.Field>
          )}

          <F.Actions>
            <Button type="submit" size="large" disabled={!isValid || (needsVerify && !verified)}>
              변경하기
            </Button>
            <Button as={Link} to={PATH.MYPG.ACCOUNT} type="button" variant="outline" size="large">
              회원정보 수정으로
            </Button>
          </F.Actions>
        </F.Form>
      </RequireAuth>
    </PageLayout>
  );
};

export default AccountAffiliationPage;
