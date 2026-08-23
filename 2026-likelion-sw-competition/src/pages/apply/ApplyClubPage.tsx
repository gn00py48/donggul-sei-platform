import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { createInquiry } from '@/apis/services';
import Button from '@/components/common/Button';
import RequireAuth from '@/components/common/RequireAuth';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const CLUBS = ['멋쟁이사자처럼', 'HI-SW 봉사단'];
const MAX_REASON = 500;

const schema = z.object({
  club: z.string().min(1, '지원할 동아리를 선택해 주세요.'),
  reason: z.string().min(10, '지원 동기를 10자 이상 입력해 주세요.').max(MAX_REASON),
  agreed: z.literal(true, { message: '개인정보 수집·이용에 동의해야 신청할 수 있습니다.' }),
});

type FormValues = z.infer<typeof schema>;

/** APLY_002 · 인연신청 > 동아리 신청 */
const ApplyClubPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const addApplication = useDemoStore((state) => state.addApplication);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onChange' });

  const { mutate, isPending } = useMutation({
    mutationFn: (values: FormValues) => createInquiry(values),
    // 서버가 없으므로 데모 저장소에 기록해 「신청 → 내역 확인」 흐름을 잇는다
    onSuccess: (_, values) => {
      addApplication({
        type: '동아리',
        title: values.club,
        status: '승인대기',
        body: `${values.club} 동아리 가입 신청입니다.\n\n[지원 동기]\n${values.reason}`,
      });
      toast('동아리 신청이 접수되었습니다', 'success');
      navigate(PATH.APLY.HISTORY);
    },
  });

  const reasonLength = watch('reason')?.length ?? 0;

  return (
    <PageLayout title="동아리 신청" description="가치확산 동아리 참여를 신청합니다.">
      <RequireAuth>
        <F.Form onSubmit={handleSubmit((values) => mutate(values))} noValidate>
          <F.InfoBox>
            모집 기간이 아닌 경우 신청이 제한됩니다. 동아리 소개는 연등모임 &gt; 동아리 소개에서
            확인할 수 있습니다.
          </F.InfoBox>

          <F.Field>
            <F.Label htmlFor="club">
              지원 동아리<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Select id="club" $invalid={Boolean(errors.club)} {...register('club')}>
              <option value="">동아리를 선택해 주세요</option>
              {CLUBS.map((club) => (
                <option key={club} value={club}>
                  {club}
                </option>
              ))}
            </F.Select>
            {errors.club && <F.ErrorText>{errors.club.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="reason">
              지원 동기<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Textarea
              id="reason"
              maxLength={MAX_REASON}
              placeholder="활동 경험과 지원 동기를 적어주세요."
              $invalid={Boolean(errors.reason)}
              {...register('reason')}
            />
            <F.Counter>
              {reasonLength} / {MAX_REASON}
            </F.Counter>
            {errors.reason && <F.ErrorText>{errors.reason.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.CheckLabel>
              <F.Checkbox type="checkbox" {...register('agreed')} />
              개인정보 수집·이용에 동의합니다.
            </F.CheckLabel>
            {errors.agreed && <F.ErrorText>{errors.agreed.message}</F.ErrorText>}
          </F.Field>

          <F.Actions>
            <Button type="submit" size="large" disabled={!isValid || isPending}>
              {isPending ? '제출 중…' : '신청하기'}
            </Button>
          </F.Actions>
        </F.Form>
      </RequireAuth>
    </PageLayout>
  );
};

export default ApplyClubPage;
