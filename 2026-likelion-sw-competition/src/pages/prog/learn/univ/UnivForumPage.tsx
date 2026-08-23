/** PROG_002-04 · 수행길 > 배움마당 대학생 토론 공간 목록 (Figma 41:24481) */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import FilterChips from '@/components/common/FilterChips';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { FORUM_POSTS, type ForumPost, type ForumPostType } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';
import { useDemoPosts } from '@/stores/useDemoStore';
import { transientProps } from '@/styles/transientProps';

const PAGE_SIZE = 6;

/** 필터 칩 정의 — Figma 상단 탭(전체/커뮤니티/모집중/모집완료) 그대로 */
const FILTERS = [
  { value: '', label: '전체' },
  { value: 'community', label: '커뮤니티' },
  { value: 'recruiting', label: '모집중' },
  { value: 'closed', label: '모집완료' },
];

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

const IntroTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const IntroDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x4};
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
`;

const Total = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
`;

const SortGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const SortButton = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme, $active }) => ($active ? theme.colors.textPrimary : theme.colors.textTertiary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const Divider = styled.span`
  width: 1px;
  height: 0.75rem;
  background-color: ${({ theme }) => theme.colors.border};
`;

const Scroller = styled.div`
  overflow-x: auto;
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

const GRID = '5.5rem 1fr 8rem 7rem 6rem';

const Table = styled.ul`
  min-width: 44rem;
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Head = styled.div`
  display: grid;
  grid-template-columns: ${GRID};
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const HeadCell = styled.span<{ $left?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: ${({ $left }) => ($left ? 'left' : 'center')};
`;

const Row = styled(Link, transientProps)<{ $pinned?: boolean }>`
  display: grid;
  grid-template-columns: ${GRID};
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background-color: ${({ theme, $pinned }) => ($pinned ? theme.colors.background : 'transparent')};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const Index = styled.span<{ $notice?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme, $notice }) => ($notice ? theme.colors.primary : theme.colors.textTertiary)};
  text-align: center;
`;

const Title = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Cell = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: center;
`;

const MarkCell = styled.span`
  display: flex;
  justify-content: center;
`;

/** 목록 마지막 칸 — 첨부는 「파일」, 모집중 글은 D-day 배지 (Figma 우측 컬럼) */
const RowMark = ({ post }: { post: ForumPost }) => {
  if (post.recruit?.status === '모집중') {
    return (
      <MarkCell>
        <Badge tone="primary">
          {post.recruit.dday !== undefined ? `D-${post.recruit.dday}` : '모집중'}
        </Badge>
      </MarkCell>
    );
  }
  if (post.recruit?.status === '모집완료') {
    return (
      <MarkCell>
        <Badge tone="neutral">모집완료</Badge>
      </MarkCell>
    );
  }
  return <Cell>{post.hasFile ? '파일' : '-'}</Cell>;
};

/** 필터 값에 따라 글을 거른다. 공지는 항상 통과 */
const matchFilter = (post: ForumPost, filter: string) => {
  if (post.pinned || filter === '') return true;
  if (filter === 'community') return post.type === '커뮤니티';
  if (filter === 'recruiting') return post.recruit?.status === '모집중';
  return post.recruit?.status === '모집완료';
};

const UnivForumPage = () => {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState<'latest' | 'views'>('latest');

  const reset = (fn: () => void) => {
    fn();
    setPage(1);
  };

  // 사용자가 쓴 글(데모 저장소)을 목업과 같은 모양으로 맞춰 목록에 합친다
  const demoPosts = useDemoPosts('forum');
  const demoForumPosts: ForumPost[] = demoPosts.map((post) => ({
    id: post.id,
    type: (post.category as ForumPostType | undefined) ?? '커뮤니티',
    title: post.title,
    author: post.author,
    date: post.date,
    views: post.views,
    likes: 0,
    commentCount: 0,
    body: post.body ?? '',
    // 목록 배지용 최소 정보 — 상세 모집 정보는 본문 앞줄에 들어 있다
    recruit:
      post.category === '팀원모집'
        ? { capacity: 0, status: '모집중', period: '', roles: '', contact: '' }
        : undefined,
  }));

  // 공지는 항상 상단 고정, 일반 글은 필터·검색·정렬을 거친다
  const notices = FORUM_POSTS.filter((post) => post.pinned);
  const normals = [...demoForumPosts, ...FORUM_POSTS].filter(
    (post) => !post.pinned && matchFilter(post, filter) && post.title.includes(keyword),
  ).sort((a, b) => (sort === 'views' ? b.views - a.views : b.id - a.id));

  const totalPages = Math.max(1, Math.ceil(normals.length / PAGE_SIZE));
  const paged = normals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <LearnShell target="univ" activity="forum">
      <Intro>
        <IntroTitle>토론하고 싶은 이야기나 모집글을 자유롭게 남겨주세요.</IntroTitle>
        <IntroDesc>여러분의 다양한 의견을 펼쳐주세요.</IntroDesc>
      </Intro>

      <SearchBar
        placeholder="검색어를 입력해주세요."
        onSearch={(value) => reset(() => setKeyword(value))}
      />

      <Toolbar>
        <Left>
          <Total>총 {normals.length}개</Total>
          <SortGroup>
            <SortButton
              type="button"
              $active={sort === 'latest'}
              onClick={() => reset(() => setSort('latest'))}
            >
              최신순
            </SortButton>
            <Divider aria-hidden />
            <SortButton
              type="button"
              $active={sort === 'views'}
              onClick={() => reset(() => setSort('views'))}
            >
              조회순
            </SortButton>
          </SortGroup>
        </Left>

        <Button
          as={Link}
          to={toPath(PATH.PROG.LEARN_ACTIVITY_WRITE, { target: 'univ', activity: 'forum' })}
          size="medium"
        >
          글 작성
        </Button>
      </Toolbar>

      <FilterChips
        options={FILTERS}
        value={filter}
        onChange={(value) => reset(() => setFilter(value))}
        label="토론 글 분류"
      />

      {paged.length === 0 && notices.length === 0 ? (
        <EmptyState
          message={keyword ? '검색 결과가 없습니다' : '등록된 게시글이 없습니다'}
          hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
        />
      ) : (
        <>
          <Scroller>
            <Table>
              <li>
                <Head>
                  <HeadCell>번호</HeadCell>
                  <HeadCell $left>제목</HeadCell>
                  <HeadCell>작성자</HeadCell>
                  <HeadCell>등록일</HeadCell>
                  <HeadCell>파일</HeadCell>
                </Head>
              </li>
              {page === 1 &&
                notices.map((post) => (
                  <li key={post.id}>
                    <Row
                      to={toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, {
                        target: 'univ',
                        activity: 'forum',
                        itemId: post.id,
                      })}
                      $pinned
                    >
                      <Index $notice>공지</Index>
                      <Title>{post.title}</Title>
                      <Cell>{post.author}</Cell>
                      <Cell>{post.date}</Cell>
                      <RowMark post={post} />
                    </Row>
                  </li>
                ))}
              {paged.map((post) => (
                <li key={post.id}>
                  <Row
                    to={toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, {
                      target: 'univ',
                      activity: 'forum',
                      itemId: post.id,
                    })}
                  >
                    <Index>{post.id}</Index>
                    <Title>
                      [{post.type}] {post.title}
                    </Title>
                    <Cell>{post.author}</Cell>
                    <Cell>{post.date}</Cell>
                    <RowMark post={post} />
                  </Row>
                </li>
              ))}
            </Table>
          </Scroller>
          {paged.length === 0 && (
            <EmptyState
              message={keyword ? '검색 결과가 없습니다' : '조건에 맞는 게시글이 없습니다'}
              hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
            />
          )}
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </LearnShell>
  );
};

export default UnivForumPage;
