import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPostDetail, getPosts } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Loading from '@/components/common/Loading';
import PageLayout from '@/components/layout/PageLayout';
import { getBoardConfig } from '@/constants/boardPages';
import { PATH, toPath } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDemoPosts } from '@/stores/useDemoStore';
import { downloadMockFile } from '@/utils/prototype';
import type { Post } from '@/types';

const Author = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};

  strong {
    ${({ theme }) => theme.typography.body01Semibold};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const DateText = styled.time`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

const Body = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  min-height: 12rem;
  padding: ${({ theme }) => theme.spacing.x10} 0 ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/** 조회수·공감·댓글 줄 (Figma 96:18382) */
const StatRow = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  gap: ${({ theme }) => theme.spacing.x6};
  padding-bottom: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 첨부파일 줄 (Figma 41:23811 — 파일명 + 다운로드 · 바로보기) */
const FileBar = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const FileName = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const FileAction = styled.button`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 첨부파일 바로보기 — 본문 아래 인라인 미리보기 (프로토타입은 예시 문서를 보여준다) */
const Preview = styled.div`
  margin-top: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const PreviewName = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const PreviewBody = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  margin-top: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/* ── 댓글 (로컬 상태 — 서버가 없어 화면 안에서만 유지된다) ── */

const CommentSection = styled.section`
  margin-top: ${({ theme }) => theme.spacing.x10};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  padding-top: ${({ theme }) => theme.spacing.x8};
`;

const CommentTitle = styled.h2`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CommentList = styled.ul`
  display: flex;
  flex-direction: column;
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

const CommentItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x5} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const CommentMeta = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};

  time {
    ${({ theme }) => theme.typography.body03Regular};
    margin-left: ${({ theme }) => theme.spacing.x3};
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

const CommentBody = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const CommentEmpty = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  padding: ${({ theme }) => theme.spacing.x5} 0;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const CommentForm = styled.form`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x5};
`;

const CommentInput = styled.input`
  ${({ theme }) => theme.typography.body01Regular};
  flex: 1;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x5};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textPrimary};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.backgroundGray};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }
`;

/** 운영팀 답변 박스 — 묻고답하기 답변완료 게시글 */
const Answer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const AnswerLabel = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const AnswerBody = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/* ── 이전글/다음글 내비게이션 (Figma 41:23811) ── */

const PostNav = styled.div`
  display: flex;
  align-items: stretch;
  margin-top: ${({ theme }) => theme.spacing.x10};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
`;

const PostNavArrow = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.25rem;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const PostNavBody = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x8};
`;

/** 앞뒤 글이 없을 때 화살표 자리를 지키는 빈 칸 */
const PostNavBlank = styled.div`
  width: 3.5rem;
  background-color: ${({ theme }) => theme.colors.background};
`;

const PostNavLabel = styled.span<{ $right?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  align-items: ${({ $right }) => ($right ? 'flex-end' : 'flex-start')};

  strong {
    ${({ theme }) => theme.typography.body01Semibold};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  span {
    ${({ theme }) => theme.typography.body02Regular};
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

/**
 * COMM_001-02 (41:23811) / 002-02 (121:21925) / 003-02 (96:18382) / 004-02 (96:18528)
 * 보리마당 게시글 상세 공통 — 배너에 게시글 제목, 탭바 유지(Figma 상세 규칙).
 */
interface Comment {
  author: string;
  date: string;
  body: string;
}

const BoardDetailPage = () => {
  const { pathname } = useLocation();
  const { postId = '' } = useParams();
  const board = pathname.split('/')[2] ?? '';
  const config = getBoardConfig(board);

  const user = useAuthStore((state) => state.user);

  // 사용자가 쓴 글(데모 저장소)이면 서버 대신 저장소에서 꺼낸다
  const demoPosts = useDemoPosts(board);
  const demoPost = demoPosts.find((post) => String(post.id) === postId);

  const { data, isPending, isError } = useQuery({
    queryKey: queryKeys.posts.detail(board, postId),
    queryFn: () => getPostDetail(board, postId),
    enabled: Boolean(config && postId && !demoPost),
  });

  // 이전글/다음글은 목록 순서를 따라야 해서 목록도 함께 읽는다 (한 페이지에 다 들어오는 목업 기준)
  const { data: list } = useQuery({
    queryKey: queryKeys.posts.list(board, { size: 100 }),
    queryFn: () => getPosts(board, { page: 1, size: 100 }),
    enabled: Boolean(config),
  });

  // 첨부 바로보기 인라인 미리보기 토글 — 다른 글로 이동하면 자동으로 닫히도록 글 id 를 기억한다
  const [previewFor, setPreviewFor] = useState<string | null>(null);
  const previewOpen = previewFor === postId;
  // 댓글 — 글 사이를 오가도 섞이지 않도록 게시글 id 별로 담는다 (로컬 상태)
  const [commentsByPost, setCommentsByPost] = useState<Record<string, Comment[]>>({});
  const [commentInput, setCommentInput] = useState('');

  if (!config) return <Navigate to={PATH.NOT_FOUND} replace />;

  const post: Post | undefined = demoPost ?? data;

  const detailPattern = `${config.listPath}/:postId`;
  // 데모 글을 목록 앞에 붙여 이전/다음 이동에서도 이어지게 한다
  const items: Post[] = [...demoPosts, ...(list?.items ?? [])];
  const index = items.findIndex((item) => String(item.id) === postId);
  const prev = index > 0 ? items[index - 1] : undefined;
  const next = index !== -1 ? items[index + 1] : undefined;

  const comments = commentsByPost[postId] ?? [];

  const submitComment = (event: FormEvent) => {
    event.preventDefault();
    const body = commentInput.trim();
    if (!body || !user) return;
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const date = `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
    setCommentsByPost((prevMap) => ({
      ...prevMap,
      [postId]: [...(prevMap[postId] ?? []), { author: user.name, date, body }],
    }));
    setCommentInput('');
  };

  return (
    <PageLayout
      title={post?.title ?? config.title}
      backTo={config.listPath}
      meta={
        post && (
          <>
            <Author>
              작성자<strong>{post.author}</strong>
            </Author>
            <DateText>{post.date}</DateText>
          </>
        )
      }
    >
      {!demoPost && isPending ? (
        <Loading />
      ) : isError || !post ? (
        <EmptyState message="게시글을 찾을 수 없습니다" hint="목록에서 다시 선택해 주세요." />
      ) : (
        <>
          <Body>{post.body}</Body>

          <StatRow>
            <span>조회수 {post.views}</span>
            <span>댓글 {comments.length}</span>
          </StatRow>

          {post.hasFile && (
            <>
              <FileBar>
                <FileName>첨부파일.pdf</FileName>
                {/* 프로토타입 — 다운로드는 예시 파일을 실제로 내려받는다 */}
                <FileAction type="button" onClick={() => downloadMockFile('첨부파일.pdf')}>
                  다운로드 ›
                </FileAction>
                <FileAction
                  type="button"
                  aria-expanded={previewOpen}
                  onClick={() => setPreviewFor(previewOpen ? null : postId)}
                >
                  {previewOpen ? '닫기 ›' : '바로보기 ›'}
                </FileAction>
              </FileBar>

              {/* 바로보기 — 본문 아래 인라인 미리보기 (서버가 없어 예시 문서를 보여준다) */}
              {previewOpen && (
                <Preview role="region" aria-label="첨부파일 미리보기">
                  <PreviewName>첨부파일.pdf 미리보기</PreviewName>
                  <PreviewBody>
                    {`「${post.title}」 관련 첨부 문서입니다.\n실제 서비스에서는 서버에 저장된 원본 문서가 이 자리에 표시됩니다.`}
                  </PreviewBody>
                </Preview>
              )}
            </>
          )}

          {post.answer && (
            <Answer>
              <AnswerLabel>운영팀 답변</AnswerLabel>
              <AnswerBody>{post.answer}</AnswerBody>
            </Answer>
          )}

          {/* 댓글 — 서버가 없어 화면 안에서만 유지되는 로컬 상태 */}
          <CommentSection aria-label="댓글">
            <CommentTitle>댓글 {comments.length}</CommentTitle>

            {comments.length === 0 ? (
              <CommentEmpty>첫 번째 댓글을 남겨보세요.</CommentEmpty>
            ) : (
              <CommentList>
                {comments.map((comment, i) => (
                  <CommentItem key={`${comment.date}-${i}`}>
                    <CommentMeta>
                      {comment.author}
                      <time>{comment.date}</time>
                    </CommentMeta>
                    <CommentBody>{comment.body}</CommentBody>
                  </CommentItem>
                ))}
              </CommentList>
            )}

            <CommentForm onSubmit={submitComment}>
              <CommentInput
                aria-label="댓글 입력"
                placeholder={
                  user ? '댓글을 입력해 주세요.' : '로그인 후 댓글을 작성할 수 있습니다.'
                }
                value={commentInput}
                disabled={!user}
                onChange={(event) => setCommentInput(event.target.value)}
              />
              <Button type="submit" size="medium" disabled={!user || !commentInput.trim()}>
                등록
              </Button>
            </CommentForm>
          </CommentSection>

          {/* 목록 순서 기준 앞뒤 글. 없으면 화살표 없이 안내만 남긴다 */}
          <PostNav>
            {prev ? (
              <PostNavArrow to={toPath(detailPattern, { postId: prev.id })} aria-label="이전글">
                ‹
              </PostNavArrow>
            ) : (
              <PostNavBlank aria-hidden />
            )}
            <PostNavBody>
              <PostNavLabel>
                <strong>이전글</strong>
                <span>{prev ? prev.title : '이전글이 없습니다'}</span>
              </PostNavLabel>
              <PostNavLabel $right>
                <strong>다음글</strong>
                <span>{next ? next.title : '다음글이 없습니다'}</span>
              </PostNavLabel>
            </PostNavBody>
            {next ? (
              <PostNavArrow to={toPath(detailPattern, { postId: next.id })} aria-label="다음글">
                ›
              </PostNavArrow>
            ) : (
              <PostNavBlank aria-hidden />
            )}
          </PostNav>
        </>
      )}

      <Footer>
        <Button as={Link} to={config.listPath} variant="outline" size="large">
          목록
        </Button>
      </Footer>
    </PageLayout>
  );
};

export default BoardDetailPage;
