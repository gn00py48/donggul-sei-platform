/** PROG_002-04d/04e · 수행길 > 배움마당 대학생 토론 상세 (Figma 41:24775 커뮤니티 · 41:24807 팀원 모집) */
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { FORUM_POSTS, type ForumPost, type ForumPostType } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';
import { useDemoPosts } from '@/stores/useDemoStore';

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

/** 팀원 모집글 전용 모집 정보 블록 (Figma 팀원 모집 상세) */
const RecruitBox = styled.dl`
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const RecruitLabel = styled.dt`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const RecruitValue = styled.dd`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Body = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x10} 0;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-line;
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding-bottom: ${({ theme }) => theme.spacing.x10};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Stat = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 공감 버튼 — 누르면 로컬 상태로 숫자가 늘어난다 */
const LikeButton = styled.button<{ $liked: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $liked }) => ($liked ? theme.colors.primary : theme.colors.borderSubtle)};
  color: ${({ theme, $liked }) => ($liked ? theme.colors.primary : theme.colors.textSecondary)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const listPath = toPath(PATH.PROG.LEARN_ACTIVITY, { target: 'univ', activity: 'forum' });

const UnivForumDetailPage = () => {
  const { itemId = '' } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const demoPosts = useDemoPosts('forum');

  // 목업에서 먼저 찾고, 없으면 사용자가 쓴 글(데모 저장소)에서 찾는다
  const demoPost = demoPosts.find((item) => item.id === Number(itemId));
  const post: ForumPost | undefined =
    FORUM_POSTS.find((item) => item.id === Number(itemId)) ??
    (demoPost && {
      id: demoPost.id,
      type: (demoPost.category as ForumPostType | undefined) ?? '커뮤니티',
      title: demoPost.title,
      author: demoPost.author,
      date: demoPost.date,
      views: demoPost.views,
      likes: 0,
      commentCount: 0,
      body: demoPost.body ?? '',
    });

  if (!post) {
    return (
      <LearnShell target="univ" activity="forum">
        <EmptyState message="게시글을 찾을 수 없습니다" hint="삭제되었거나 잘못된 주소입니다." />
        <Actions>
          <Button as={Link} to={listPath} variant="outline" size="medium">
            목록으로
          </Button>
        </Actions>
      </LearnShell>
    );
  }

  return (
    <LearnShell target="univ" activity="forum">
      <Head>
        <TitleRow>
          <BackButton type="button" aria-label="뒤로 가기" onClick={() => navigate(-1)}>
            ‹
          </BackButton>
          <Title>
            {post.pinned ? post.title : `[${post.type}] ${post.title}`}
          </Title>
        </TitleRow>
        <MetaRow>
          <Author>
            작성자<strong>{post.author}</strong>
          </Author>
          <DateText>{post.date}</DateText>
        </MetaRow>
      </Head>

      {/* 팀원 모집글만 모집 정보 블록을 추가로 보여준다 */}
      {post.recruit && (
        <RecruitBox>
          <RecruitLabel>모집 상태</RecruitLabel>
          <RecruitValue>
            <Badge tone={post.recruit.status === '모집중' ? 'primary' : 'neutral'}>
              {post.recruit.status}
            </Badge>
            {post.recruit.dday !== undefined && `마감까지 D-${post.recruit.dday}`}
          </RecruitValue>
          <RecruitLabel>모집 인원</RecruitLabel>
          <RecruitValue>{post.recruit.capacity}명</RecruitValue>
          <RecruitLabel>모집 기간</RecruitLabel>
          <RecruitValue>{post.recruit.period}</RecruitValue>
          <RecruitLabel>모집 역할</RecruitLabel>
          <RecruitValue>{post.recruit.roles}</RecruitValue>
          <RecruitLabel>연락 방법</RecruitLabel>
          <RecruitValue>{post.recruit.contact}</RecruitValue>
        </RecruitBox>
      )}

      <Body>{post.body}</Body>

      <StatRow>
        <Stat>조회수 {post.views}</Stat>
        <LikeButton type="button" $liked={liked} onClick={() => setLiked((prev) => !prev)}>
          ♥ 공감 {post.likes + (liked ? 1 : 0)}
        </LikeButton>
        <Stat>댓글 {post.commentCount}</Stat>
      </StatRow>

      <Actions>
        <Button as={Link} to={listPath} variant="outline" size="large">
          목록
        </Button>
      </Actions>
    </LearnShell>
  );
};

export default UnivForumDetailPage;
