/** PROG_002-05a · 수행길 > 배움마당 교원 AI 윤리교육 상세 (Figma 41:23624) */
import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Thumbnail from '@/components/common/Thumbnail';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { ETHICS_POSTS, type EthicsComment } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';
import { PHOTOS } from '@/constants/images';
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

const Hero = styled.div`
  max-width: 54rem;
  margin: ${({ theme }) => theme.spacing.x10} auto 0;
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 54rem;
  margin: ${({ theme }) => theme.spacing.x4} auto 0;
`;

const LikeButton = styled.button<{ $liked: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme, $liked }) => ($liked ? theme.colors.error : theme.colors.textSecondary)};

  &:hover {
    color: ${({ theme }) => theme.colors.error};
  }
`;

const Stat = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ── 첨부 수업 자료 행 (프롬프트 공유 상세와 동일한 결) ── */

const FileRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  margin-bottom: ${({ theme }) => theme.spacing.x10};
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

const Body = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x10} 0;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-line;
`;

/* ── 댓글 (Figma 하단 댓글 영역) ── */

const CommentSection = styled.section`
  padding-top: ${({ theme }) => theme.spacing.x8};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const CommentTitle = styled.h3`
  ${({ theme }) => theme.typography.heading07};
  margin-bottom: ${({ theme }) => theme.spacing.x6};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CommentList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x6};
`;

const CommentItem = styled.li`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x4};
`;

/** 프로필 사진 대체 이니셜 원 */
const Avatar = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 3rem;
  height: 3rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};
`;

const CommentBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
`;

const CommentMeta = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};

  span {
    ${({ theme }) => theme.typography.body03Regular};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

const CommentText = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CommentFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CommentLike = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const CommentForm = styled.form`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const CommentInput = styled.input`
  ${({ theme }) => theme.typography.body01Regular};
  flex: 1;
  height: 3.25rem;
  padding: 0 ${({ theme }) => theme.spacing.x4};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  background-color: ${({ theme }) => theme.colors.surface};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const listPath = toPath(PATH.PROG.LEARN_ACTIVITY, { target: 'teacher', activity: 'ethics' });

const TeacherEthicsDetailPage = () => {
  const { itemId = '' } = useParams();
  const navigate = useNavigate();
  const post = ETHICS_POSTS.find((item) => item.id === Number(itemId));

  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<EthicsComment[]>(post?.comments ?? []);
  const [draft, setDraft] = useState('');
  const toast = useToast();

  if (!post) {
    return (
      <LearnShell target="teacher" activity="ethics">
        <EmptyState message="교육 자료를 찾을 수 없습니다" hint="삭제되었거나 잘못된 주소입니다." />
        <Actions>
          <Button as={Link} to={listPath} variant="outline" size="medium">
            목록으로
          </Button>
        </Actions>
      </LearnShell>
    );
  }

  const submitComment = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        author: '나',
        affiliation: '연화마당 회원',
        text,
        date: '방금 전',
        likes: 0,
      },
    ]);
    setDraft('');
    toast('댓글을 등록했습니다', 'success');
  };

  return (
    <LearnShell target="teacher" activity="ethics">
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

      <Hero>
        <Thumbnail src={PHOTOS.seminar} label={post.title} radius="0.75rem" />
      </Hero>
      <StatRow>
        <LikeButton type="button" $liked={liked} onClick={() => setLiked((prev) => !prev)}>
          ♥ 공감 {post.likes + (liked ? 1 : 0)}
        </LikeButton>
        <Stat>조회수 {post.views}</Stat>
      </StatRow>

      <Body>{post.body}</Body>

      <FileRow>
        <FileName>📄 {post.fileName}</FileName>
        {/* 다운로드는 브라우저 안에서 실제로 동작하고, 공유는 현재 링크를 복사한다 */}
        <FileAction type="button" onClick={() => downloadMockFile(post.fileName, post.body)}>
          다운로드 ›
        </FileAction>
        <FileAction type="button" onClick={() => void copyCurrentLink('교육 자료 링크')}>
          공유 ›
        </FileAction>
      </FileRow>

      <CommentSection aria-label="댓글">
        <CommentTitle>댓글</CommentTitle>
        {comments.length === 0 ? (
          <Stat>첫 댓글을 남겨보세요.</Stat>
        ) : (
          <CommentList>
            {comments.map((comment) => (
              <CommentItem key={comment.id}>
                <Avatar aria-hidden>{comment.author.charAt(0)}</Avatar>
                <CommentBody>
                  <CommentMeta>
                    {comment.author}
                    <span>/ {comment.affiliation}</span>
                  </CommentMeta>
                  <CommentText>{comment.text}</CommentText>
                  <CommentFoot>
                    <CommentLike>♥ 공감 {comment.likes}</CommentLike>
                    <CommentLike>{comment.date}</CommentLike>
                  </CommentFoot>
                </CommentBody>
              </CommentItem>
            ))}
          </CommentList>
        )}

        <CommentForm onSubmit={submitComment}>
          <CommentInput
            value={draft}
            placeholder="댓글을 작성해주세요"
            aria-label="댓글 입력"
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="button" variant="outline" size="large" onClick={() => setDraft('')}>
            취소
          </Button>
          <Button type="submit" size="large" disabled={!draft.trim()}>
            댓글
          </Button>
        </CommentForm>
      </CommentSection>

      <Actions>
        <Button as={Link} to={listPath} variant="outline" size="large">
          목록
        </Button>
      </Actions>
    </LearnShell>
  );
};

export default TeacherEthicsDetailPage;
