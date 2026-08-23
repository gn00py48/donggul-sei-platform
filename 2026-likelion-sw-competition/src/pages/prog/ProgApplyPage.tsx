import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { applyProgram, getPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Button from '@/components/common/Button';
import RequireAuth from '@/components/common/RequireAuth';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const MAX_REASON = 500;

const schema = z.object({
  programId: z.string().min(1, '신청할 프로그램을 선택해 주세요.'),
  reason: z
    .string()
    .min(10, '신청 사유를 10자 이상 입력해 주세요.')
    .max(MAX_REASON, `${MAX_REASON}자 이내로 입력해 주세요.`),
  available: z.string().min(1, '참여 가능한 일정을 입력해 주세요.'),
  agreed: z.literal(true, { message: '개인정보 수집·이용에 동의해야 신청할 수 있습니다.' }),
});

type FormValues = z.infer<typeof schema>;

/** PROG_005-01 · 수행길 > 배움신청 신청서 */
const ProgApplyPage = () => {
  const navigate = useNavigate();
  const { data: programs } = useQuery({
    queryKey: queryKeys.programs.list({ status: '모집중' }),
    queryFn: () => getPrograms({ status: '모집중' }),
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onChange' });

  const addApplication = useDemoStore((state) => state.addApplication);
  const toast = useToast();

  const { mutate, isPending } = useMutation({
    mutationFn: (values: FormValues) => applyProgram(values.programId, values),
    onSuccess: (result, values) => {
      // 데모 저장소에도 남겨 「신청 → 내역에서 확인」 흐름을 이어준다
      const program = programs?.find((item) => String(item.id) === values.programId);
      addApplication({
        type: '프로그램',
        title: program?.title ?? '배움 프로그램',
        status: '접수',
        body: values.reason,
      });
      navigate(PATH.PROG.APPLY_DONE, { state: { applyNo: result.applyNo } });
    },
    onError: () => {
      toast('신청 접수에 실패했습니다. 잠시 후 다시 시도해 주세요', 'warning');
    },
  });

  const reasonLength = watch('reason')?.length ?? 0;

  return (
    <PageLayout title="배움신청" description="참여할 프로그램을 선택하고 신청서를 작성합니다.">
      <RequireAuth>
        <F.Form onSubmit={handleSubmit((values) => mutate(values))} noValidate>
          <F.InfoBox>
            제출 후 마이보리수 &gt; 신청 내역에서 진행 상태를 확인할 수 있습니다.
          </F.InfoBox>

          <F.Field>
            <F.Label htmlFor="programId">
              신청 프로그램<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Select
              id="programId"
              $invalid={Boolean(errors.programId)}
              {...register('programId')}
            >
              <option value="">프로그램을 선택해 주세요</option>
              {programs?.map((program) => (
                <option key={program.id} value={program.id}>
                  {program.title} ({program.target} · 신청 {program.applyPeriod})
                </option>
              ))}
            </F.Select>
            {errors.programId && <F.ErrorText>{errors.programId.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="reason">
              신청 사유<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Textarea
              id="reason"
              maxLength={MAX_REASON}
              placeholder="참여하고 싶은 이유와 기대하는 점을 적어주세요."
              $invalid={Boolean(errors.reason)}
              {...register('reason')}
            />
            <F.Counter>
              {reasonLength} / {MAX_REASON}
            </F.Counter>
            {errors.reason && <F.ErrorText>{errors.reason.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="available">
              참여 가능 일정<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Input
              id="available"
              placeholder="예) 평일 저녁, 주말 오전 가능"
              $invalid={Boolean(errors.available)}
              {...register('available')}
            />
            {errors.available && <F.ErrorText>{errors.available.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="file">첨부파일</F.Label>
            <F.Input id="file" type="file" />
            <F.Hint>선택 항목입니다. 파일 1개까지 등록할 수 있습니다.</F.Hint>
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
            <Button type="button" variant="outline" size="large" onClick={() => navigate(-1)}>
              취소
            </Button>
          </F.Actions>
        </F.Form>
      </RequireAuth>
    </PageLayout>
  );
};

export default ProgApplyPage;
