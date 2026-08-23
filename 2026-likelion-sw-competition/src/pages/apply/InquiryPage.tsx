import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { createInquiry } from '@/apis/services';
import Button from '@/components/common/Button';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const CATEGORIES = ['프로그램 신청', '동아리 참여', '기관·단체 협력', '콘텐츠·자료', '기타'];
const MAX_BODY = 1000;

const schema = z.object({
  category: z.string().min(1, '문의 유형을 선택해 주세요.'),
  title: z.string().min(2, '제목을 2자 이상 입력해 주세요.').max(60),
  email: z.email('이메일 형식이 올바르지 않습니다.'),
  body: z.string().min(10, '문의 내용을 10자 이상 입력해 주세요.').max(MAX_BODY),
  secret: z.boolean(),
  agreed: z.literal(true, { message: '개인정보 수집·이용에 동의해야 접수할 수 있습니다.' }),
});

type FormValues = z.infer<typeof schema>;

/** APLY_004 · 인연신청 > 문의하기 */
const InquiryPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const addInquiry = useDemoStore((state) => state.addInquiry);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { secret: false },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (values: FormValues) => createInquiry(values),
    // 서버가 없으므로 데모 저장소에 기록해 「접수 → 내역 확인」 흐름을 잇는다 (답변대기 상태)
    onSuccess: (_, values) => {
      addInquiry({ category: values.category, title: values.title, body: values.body });
      toast('문의가 접수되었습니다. 답변은 등록하신 이메일로 안내됩니다', 'success');
      navigate(PATH.APLY.INQUIRY_HISTORY);
    },
  });

  const bodyLength = watch('body')?.length ?? 0;

  return (
    <PageLayout title="문의하기" description="궁금한 점이나 협력 제안을 남겨주세요.">
      <F.Form onSubmit={handleSubmit((values) => mutate(values))} noValidate>
        <F.InfoBox>
          기관·단체 단위 교육 협력도 이곳에서 신청하실 수 있습니다. 답변은 등록하신 이메일로
          안내드립니다.
        </F.InfoBox>

        <F.Field>
          <F.Label htmlFor="category">
            문의 유형<F.Required aria-hidden>*</F.Required>
          </F.Label>
          <F.Select id="category" $invalid={Boolean(errors.category)} {...register('category')}>
            <option value="">유형을 선택해 주세요</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </F.Select>
          {errors.category && <F.ErrorText>{errors.category.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="title">
            제목<F.Required aria-hidden>*</F.Required>
          </F.Label>
          <F.Input
            id="title"
            placeholder="제목을 입력해 주세요."
            $invalid={Boolean(errors.title)}
            {...register('title')}
          />
          {errors.title && <F.ErrorText>{errors.title.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="email">
            답변받을 이메일<F.Required aria-hidden>*</F.Required>
          </F.Label>
          <F.Input
            id="email"
            type="email"
            placeholder="example@dongguk.edu"
            $invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email && <F.ErrorText>{errors.email.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="body">
            문의 내용<F.Required aria-hidden>*</F.Required>
          </F.Label>
          <F.Textarea
            id="body"
            maxLength={MAX_BODY}
            placeholder="문의하실 내용을 자세히 적어주세요."
            $invalid={Boolean(errors.body)}
            {...register('body')}
          />
          <F.Counter>
            {bodyLength} / {MAX_BODY}
          </F.Counter>
          {errors.body && <F.ErrorText>{errors.body.message}</F.ErrorText>}
        </F.Field>

        <F.Field>
          <F.Label htmlFor="file">첨부파일</F.Label>
          <F.Input id="file" type="file" />
          <F.Hint>선택 항목입니다.</F.Hint>
        </F.Field>

        <F.Field>
          <F.CheckLabel>
            <F.Checkbox type="checkbox" {...register('secret')} />
            비공개로 문의합니다. (작성자와 운영팀만 열람)
          </F.CheckLabel>
          <F.CheckLabel>
            <F.Checkbox type="checkbox" {...register('agreed')} />
            개인정보 수집·이용에 동의합니다.
          </F.CheckLabel>
          {errors.agreed && <F.ErrorText>{errors.agreed.message}</F.ErrorText>}
        </F.Field>

        <F.Actions>
          <Button type="submit" size="large" disabled={!isValid || isPending}>
            {isPending ? '접수 중…' : '문의 접수'}
          </Button>
        </F.Actions>
      </F.Form>
    </PageLayout>
  );
};

export default InquiryPage;
