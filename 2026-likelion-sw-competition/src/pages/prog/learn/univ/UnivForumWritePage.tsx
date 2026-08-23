/** PROG_002-04c · 수행길 > 배움마당 대학생 토론 글 작성 (Figma 41:24839) */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import RequireAuth from '@/components/common/RequireAuth';
import * as F from '@/components/common/Form/Form.styled';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { PATH, toPath } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDemoStore } from '@/stores/useDemoStore';

const MAX_BODY = 2000;

const schema = z
  .object({
    type: z.enum(['커뮤니티', '팀원모집']),
    visibility: z.enum(['공개', '비공개']),
    title: z.string().min(2, '제목을 2자 이상 입력해 주세요.').max(60, '제목은 60자 이내입니다.'),
    body: z.string().min(10, '내용을 10자 이상 입력해 주세요.').max(MAX_BODY),
    fileName: z.string(),
    /** 팀원모집 전용 — 커뮤니티 글이면 검사하지 않는다 */
    capacity: z.string(),
    period: z.string(),
    roles: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.type !== '팀원모집') return;
    if (!/^\d+$/.test(values.capacity) || Number(values.capacity) < 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['capacity'],
        message: '모집 인원을 숫자로 입력해 주세요.',
      });
    }
    if (values.period.trim().length < 2) {
      ctx.addIssue({ code: 'custom', path: ['period'], message: '모집 기간을 입력해 주세요.' });
    }
    if (values.roles.trim().length < 2) {
      ctx.addIssue({ code: 'custom', path: ['roles'], message: '모집 역할을 입력해 주세요.' });
    }
  });

type FormValues = z.infer<typeof schema>;

/** 글 유형·공개 여부 선택 칩 (Figma 상단 라디오 그룹) */
const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const ChipGroupLabel = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  margin-right: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Chip = styled.label<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderSubtle)};
  background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.surface)};
  color: ${({ theme, $active }) => ($active ? theme.colors.textOnPrimary : theme.colors.textSecondary)};
  cursor: pointer;

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
`;

const listPath = toPath(PATH.PROG.LEARN_ACTIVITY, { target: 'univ', activity: 'forum' });

const UnivForumWritePage = () => {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  const user = useAuthStore((state) => state.user);
  const addPost = useDemoStore((state) => state.addPost);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      type: '커뮤니티',
      visibility: '공개',
      title: '',
      body: '',
      fileName: '',
      capacity: '',
      period: '',
      roles: '',
    },
  });

  /** 서버가 없으므로 데모 저장소에 쌓는다 — 목록·상세가 이 글을 바로 보여준다 */
  const onSubmit = (values: FormValues) => {
    // 팀원모집 글은 모집 정보를 본문 앞에 붙여 상세에서도 함께 보이게 한다
    const recruitBlock =
      values.type === '팀원모집'
        ? `[모집 정보] 인원 ${values.capacity}명 · 기간 ${values.period} · 역할 ${values.roles}\n\n`
        : '';
    addPost('forum', {
      title: values.title,
      author: values.visibility === '공개' ? (user?.name ?? '회원') : '익명',
      category: values.type,
      body: `${recruitBlock}${values.body}`,
    });
    setDone(true);
  };

  const type = watch('type');
  const visibility = watch('visibility');
  const bodyLength = watch('body')?.length ?? 0;

  return (
    <LearnShell target="univ" activity="forum">
      <RequireAuth>
        <F.Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <ChipRow role="radiogroup" aria-label="글 유형">
            <ChipGroupLabel>글 유형</ChipGroupLabel>
            {(['커뮤니티', '팀원모집'] as const).map((option) => (
              <Chip key={option} $active={type === option}>
                <input type="radio" value={option} {...register('type')} />
                {option}
              </Chip>
            ))}
          </ChipRow>

          <ChipRow role="radiogroup" aria-label="공개 여부">
            <ChipGroupLabel>공개 여부</ChipGroupLabel>
            {(['공개', '비공개'] as const).map((option) => (
              <Chip key={option} $active={visibility === option}>
                <input type="radio" value={option} {...register('visibility')} />
                {option}
              </Chip>
            ))}
          </ChipRow>

          <F.Field>
            <F.Label htmlFor="title">
              제목<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Input
              id="title"
              placeholder="제목을 작성해주세요"
              $invalid={Boolean(errors.title)}
              {...register('title')}
            />
            {errors.title && <F.ErrorText>{errors.title.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Label htmlFor="body">
              내용<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Textarea
              id="body"
              maxLength={MAX_BODY}
              placeholder="내용을 작성해주세요"
              $invalid={Boolean(errors.body)}
              {...register('body')}
            />
            <F.Counter>
              {bodyLength} / {MAX_BODY}
            </F.Counter>
            {errors.body && <F.ErrorText>{errors.body.message}</F.ErrorText>}
          </F.Field>

          {/* 팀원모집을 고르면 모집 정보 입력란이 추가로 열린다 */}
          {type === '팀원모집' && (
            <>
              <F.Field>
                <F.Label htmlFor="capacity">
                  모집 인원<F.Required aria-hidden>*</F.Required>
                </F.Label>
                <F.Input
                  id="capacity"
                  inputMode="numeric"
                  placeholder="예) 2"
                  $invalid={Boolean(errors.capacity)}
                  {...register('capacity')}
                />
                {errors.capacity && <F.ErrorText>{errors.capacity.message}</F.ErrorText>}
              </F.Field>

              <F.Field>
                <F.Label htmlFor="period">
                  모집 기간<F.Required aria-hidden>*</F.Required>
                </F.Label>
                <F.Input
                  id="period"
                  placeholder="예) 2026.06.01 ~ 2026.06.08"
                  $invalid={Boolean(errors.period)}
                  {...register('period')}
                />
                {errors.period && <F.ErrorText>{errors.period.message}</F.ErrorText>}
              </F.Field>

              <F.Field>
                <F.Label htmlFor="roles">
                  모집 역할<F.Required aria-hidden>*</F.Required>
                </F.Label>
                <F.Input
                  id="roles"
                  placeholder="예) 데이터 분석 1명 · 발표 1명"
                  $invalid={Boolean(errors.roles)}
                  {...register('roles')}
                />
                {errors.roles && <F.ErrorText>{errors.roles.message}</F.ErrorText>}
              </F.Field>
            </>
          )}

          <F.Field>
            <F.Label htmlFor="fileName">(선택) 첨부파일명</F.Label>
            <F.Input id="fileName" placeholder="예) 발표자료.pdf" {...register('fileName')} />
            <F.Hint>프로토타입에서는 파일명만 입력받습니다.</F.Hint>
          </F.Field>

          <F.Actions>
            <Button type="submit" size="large" disabled={!isValid}>
              작성 완료
            </Button>
            <Button type="button" variant="outline" size="large" onClick={() => navigate(-1)}>
              취소
            </Button>
          </F.Actions>
        </F.Form>

        <Modal
          open={done}
          message="글이 등록되었습니다"
          description="작성한 글은 토론 공간 목록에서 확인할 수 있습니다."
          confirmLabel="목록으로"
          onConfirm={() => navigate(listPath)}
        />
      </RequireAuth>
    </LearnShell>
  );
};

export default UnivForumWritePage;
