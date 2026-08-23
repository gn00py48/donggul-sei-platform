/** PROG_002-05c · 수행길 > 배움마당 교원 프롬프트 공유 상세 (Figma 41:23715) */
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { css, type Theme } from '@emotion/react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { PROMPT_POSTS } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';
import { transientProps } from '@/styles/transientProps';
import { useToast } from '@/stores/useToastStore';
import { copyCurrentLink, downloadMockFile } from '@/utils/prototype';

const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const Author = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};

  strong {
    ${({ theme }) => theme.typography.body02Semibold};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const DateText = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Body = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x10} 0;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-line;
`;

/* ── 첨부 파일 행 (Figma 파일명 + 다운로드/바로보기) ── */

const FileRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const FileName = styled.span`
  ${({ theme }) => theme.typography.heading08};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const FileAction = styled.button`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 「바로보기」로 펼치는 프롬프트 원문 */
const PromptView = styled.pre`
  ${({ theme }) => theme.typography.body02Regular};
  padding: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x4};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-wrap;
  word-break: break-word;
  font-family: inherit;
`;

/* ── 이전글/다음글 내비게이션 (Figma 하단 블록) ── */

const PrevNext = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: ${({ theme }) => theme.spacing.x10};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/** 이전/다음 칸 공통 스타일. 링크판과 비활성판이 함께 쓴다 */
const prevNextCell = ({ $next, theme }: { $next?: boolean; theme: Theme }) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.x1};
  padding: ${theme.spacing.x5} ${theme.spacing.x6};
  text-align: ${$next ? 'right' : 'left'};
`;

const PrevNextLink = styled(Link, transientProps)<{ $next?: boolean }>`
  ${prevNextCell};
  background-color: ${({ theme }) => theme.colors.background};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

/** 이전/다음 글이 없을 때 쓰는 비활성 칸 — styled(Link) 는 as prop 을 받지 못한다 */
const PrevNextEmpty = styled.div<{ $next?: boolean }>`
  ${prevNextCell};
  background-color: ${({ theme }) => theme.colors.background};
`;

const PrevNextTitle = styled.span`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const PrevNextLabel = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const listPath = toPath(PATH.PROG.LEARN_ACTIVITY, { target: 'teacher', activity: 'prompt' });

const detailPath = (id: number) =>
  toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, { target: 'teacher', activity: 'prompt', itemId: id });

const TeacherPromptDetailPage = () => {
  const { itemId = '' } = useParams();
  const navigate = useNavigate();
  const [showPrompt, setShowPrompt] = useState(false);
  const toast = useToast();

  const index = PROMPT_POSTS.findIndex((item) => item.id === Number(itemId));
  const post = index >= 0 ? PROMPT_POSTS[index] : undefined;

  if (!post) {
    return (
      <LearnShell target="teacher" activity="prompt">
        <EmptyState message="게시글을 찾을 수 없습니다" hint="삭제되었거나 잘못된 주소입니다." />
        <Actions>
          <Button as={Link} to={listPath} variant="outline" size="medium">
            목록으로
          </Button>
        </Actions>
      </LearnShell>
    );
  }

  const prev = index > 0 ? PROMPT_POSTS[index - 1] : undefined;
  const next = index < PROMPT_POSTS.length - 1 ? PROMPT_POSTS[index + 1] : undefined;

  /** 프롬프트 원문을 클립보드에 복사 — 바로 붙여넣어 쓸 수 있게 */
  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(post.promptText);
      toast('프롬프트를 복사했습니다', 'success');
    } catch {
      toast('복사에 실패했습니다. 바로보기에서 직접 복사해 주세요', 'warning');
    }
  };

  return (
    <LearnShell target="teacher" activity="prompt">
      <Head>
        <TitleRow>
          <BackButton type="button" aria-label="뒤로 가기" onClick={() => navigate(-1)}>
            ‹
          </BackButton>
          <Title>{post.title}</Title>
        </TitleRow>
        <MetaRow>
          <Author>
            작성자<strong>{post.author}</strong>
          </Author>
          <DateText>{post.date}</DateText>
        </MetaRow>
      </Head>

      <Body>{post.body}</Body>

      <div>
        <FileRow>
          <FileName>📋 {post.fileName}</FileName>
          {/* 다운로드·복사는 브라우저 안에서 실제로 동작한다 */}
          <FileAction type="button" onClick={() => downloadMockFile(post.fileName, post.promptText)}>
            다운로드 ›
          </FileAction>
          <FileAction type="button" onClick={() => void copyPrompt()}>
            복사 ›
          </FileAction>
          <FileAction type="button" onClick={() => void copyCurrentLink('프롬프트 링크')}>
            공유 ›
          </FileAction>
          <FileAction type="button" onClick={() => setShowPrompt((open) => !open)}>
            {showPrompt ? '접기 ›' : '바로보기 ›'}
          </FileAction>
        </FileRow>
        {showPrompt && <PromptView>{post.promptText}</PromptView>}
      </div>

      <PrevNext>
        {prev ? (
          <PrevNextLink to={detailPath(prev.id)}>
            <PrevNextTitle>‹ {prev.title}</PrevNextTitle>
            <PrevNextLabel>이전글 제목</PrevNextLabel>
          </PrevNextLink>
        ) : (
          <PrevNextEmpty>
            <PrevNextLabel>이전글이 없습니다</PrevNextLabel>
          </PrevNextEmpty>
        )}
        {next ? (
          <PrevNextLink to={detailPath(next.id)} $next>
            <PrevNextTitle>{next.title} ›</PrevNextTitle>
            <PrevNextLabel>다음글 제목</PrevNextLabel>
          </PrevNextLink>
        ) : (
          <PrevNextEmpty $next>
            <PrevNextLabel>다음글이 없습니다</PrevNextLabel>
          </PrevNextEmpty>
        )}
      </PrevNext>

      <Actions>
        <Button as={Link} to={listPath} variant="outline" size="large">
          목록
        </Button>
      </Actions>
    </LearnShell>
  );
};

export default TeacherPromptDetailPage;
