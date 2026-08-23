import { useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import RequireAuth from '@/components/common/RequireAuth';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { getBoardConfig } from '@/constants/boardPages';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const MAX_BODY = 2000;

const schema = z.object({
  title: z.string().min(2, '제목을 2자 이상 입력해 주세요.').max(60, '제목은 60자 이내입니다.'),
  body: z.string().min(10, '내용을 10자 이상 입력해 주세요.').max(MAX_BODY),
});

type FormValues = z.infer<typeof schema>;

/** 글 유형·아이디 공개 선택 줄 (Figma 96:18414 상단) */
const OptionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x14};
`;

const OptionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const OptionLabel = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Pill = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderSubtle)};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surface};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

/** (선택) 첨부파일 줄 (Figma 96:18414 하단) */
const AttachBar = styled.button`
  ${({ theme }) => theme.typography.body01Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: left;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

/** Figma 작성 화면은 본문 폭 전체를 쓴다 — 공통 폼의 46rem 제한 해제 */
const WriteForm = styled(F.Form)`
  max-width: none;
`;

/**
 * COMM_003-03 (96:18414 「질문 작성하기」) / COMM_004-03 (96:18561 「글 작성하기」)
 * 보리마당 게시글 작성 공통 — 글 유형·플레이스홀더는 boardPages.ts 설정으로 분기한다.
 */
const BoardWritePage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const board = pathname.split('/')[2] ?? '';
  const config = getBoardConfig(board);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [postType, setPostType] = useState(config?.writeTypes?.[0] ?? '');
  const [isPublic, setIsPublic] = useState(true);
  const [fileName, setFileName] = useState('');

  const user = useAuthStore((state) => state.user);
  const addPost = useDemoStore((state) => state.addPost);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onChange' });

  if (!config || !config.writable) return <Navigate to={PATH.NOT_FOUND} replace />;

  // 서버가 없으므로 데모 저장소에 쌓는다 — 목록·상세가 이 글을 바로 보여준다
  const onSubmit = (values: FormValues) => {
    addPost(board, {
      title: values.title,
      author: isPublic ? (user?.name ?? '회원') : '익명',
      category: postType || undefined,
      body: values.body,
    });
    toast('게시글을 등록했습니다', 'success');
    navigate(config.listPath ?? PATH.HOME);
  };

  const bodyLength = watch('body')?.length ?? 0;

  return (
    <PageLayout
      title={config.writeTitle ?? `${config.title} 작성`}
      backTo={config.listPath}
      description={config.description}
    >
      <RequireAuth>
        <WriteForm onSubmit={handleSubmit(onSubmit)} noValidate>
          <OptionRow>
            {config.writeTypes && (
              <OptionGroup role="radiogroup" aria-label="글 유형">
                <OptionLabel>글 유형</OptionLabel>
                {config.writeTypes.map((type) => (
                  <Pill
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={postType === type}
                    $active={postType === type}
                    onClick={() => setPostType(type)}
                  >
                    {type}
                  </Pill>
                ))}
              </OptionGroup>
            )}

            <OptionGroup role="radiogroup" aria-label="아이디 공개 여부">
              <OptionLabel>아이디</OptionLabel>
              <Pill
                type="button"
                role="radio"
                aria-checked={isPublic}
                $active={isPublic}
                onClick={() => setIsPublic(true)}
              >
                공개
              </Pill>
              <Pill
                type="button"
                role="radio"
                aria-checked={!isPublic}
                $active={!isPublic}
                onClick={() => setIsPublic(false)}
              >
                비공개
              </Pill>
            </OptionGroup>
          </OptionRow>

          <F.Field>
            <F.Input
              id="title"
              aria-label="제목"
              placeholder={config.writeTitlePlaceholder ?? '제목을 입력해 주세요.'}
              $invalid={Boolean(errors.title)}
              {...register('title')}
            />
            {errors.title && <F.ErrorText>{errors.title.message}</F.ErrorText>}
          </F.Field>

          <F.Field>
            <F.Textarea
              id="body"
              aria-label="내용"
              maxLength={MAX_BODY}
              placeholder={config.writeBodyPlaceholder ?? '내용을 입력해 주세요.'}
              $invalid={Boolean(errors.body)}
              {...register('body')}
            />
            <F.Counter>
              {bodyLength} / {MAX_BODY}
            </F.Counter>
            {errors.body && <F.ErrorText>{errors.body.message}</F.ErrorText>}
          </F.Field>

          {/* 프로토타입 첨부 — 파일명 표기만 담당한다 */}
          <AttachBar type="button" onClick={() => fileInputRef.current?.click()}>
            📄 {fileName || '(선택) 첨부파일명'}
          </AttachBar>
          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}
          />

          <Actions>
            <Button type="submit" size="large" disabled={!isValid}>
              작성 완료
            </Button>
          </Actions>
        </WriteForm>
      </RequireAuth>
    </PageLayout>
  );
};

export default BoardWritePage;
