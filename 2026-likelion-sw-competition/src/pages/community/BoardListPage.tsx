import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPosts } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Loading from '@/components/common/Loading';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import PageLayout from '@/components/layout/PageLayout';
import { getBoardConfig } from '@/constants/boardPages';
import { PATH } from '@/routes/paths';
import { useDemoPosts } from '@/stores/useDemoStore';
import type { Post } from '@/types';

const PAGE_SIZE = 8;

/** Figma 는 검색창을 오른쪽 절반 폭으로 배치한다 */
const SearchArea = styled.div`
  display: flex;
  justify-content: flex-end;

  > form {
    max-width: 32rem;
  }
`;

/** 분류 탭(왼쪽) + 글 작성 버튼(오른쪽) 줄 */
const FilterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

/** Figma 의 밑줄형 분류 탭 (칩이 아니라 텍스트 + 언더라인) */
const FilterTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x6};
`;

const FilterTab = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  position: relative;
  padding: ${({ theme }) => theme.spacing.x2} 0 ${({ theme }) => theme.spacing.x3};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textPrimary)};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 총 건수(왼쪽) + 정렬(오른쪽) 줄 */
const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin: ${({ theme }) => theme.spacing.x6} 0 ${({ theme }) => theme.spacing.x4};
`;

const Total = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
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

/* ── 목록 — Figma 는 컬럼 헤더 없는 단순 행(번호·제목 ··· 날짜·파일/상태) ── */

const List = styled.ul`
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Row = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x2};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const Index = styled.span<{ $pinned?: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  flex-shrink: 0;
  min-width: 3.5rem;
  color: ${({ theme, $pinned }) => ($pinned ? theme.colors.primary : theme.colors.textPrimary)};
`;

const Title = styled.span`
  ${({ theme }) => theme.typography.body01Regular};
  flex: 1;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Cell = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const StatusText = styled.span<{ $done?: boolean }>`
  ${({ theme }) => theme.typography.body02Regular};
  flex-shrink: 0;
  min-width: 4rem;
  color: ${({ theme, $done }) => ($done ? theme.colors.textTertiary : theme.colors.primary)};
  text-align: right;
`;

/** 첨부 표시 — Figma 는 문서 아이콘/「파일」 텍스트를 날짜 옆에 둔다 */
const FileMark = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  flex-shrink: 0;
  min-width: 2rem;
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: right;
`;

/**
 * COMM_001-01 (41:23764) / 002-01 (121:21769) / 003-01 (96:18299) / 004-01 (96:18455)
 * 보리마당 게시판 목록 공통 — 게시판별 차이(분류 탭 · 상태 · 글 작성)는 boardPages.ts 설정으로 분기한다.
 */
const BoardListPage = () => {
  const { pathname } = useLocation();
  const board = pathname.split('/')[2] ?? '';
  const config = getBoardConfig(board);

  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState<'latest' | 'views'>('latest');

  const { data, isPending } = useQuery({
    queryKey: queryKeys.posts.list(board, { page, keyword, filter, sort }),
    queryFn: () => getPosts(board, { page, size: PAGE_SIZE, keyword, category: filter, sort }),
    enabled: Boolean(config),
  });

  // 사용자가 방금 쓴 글(데모 저장소)을 목업 목록 앞에 붙인다 — 「작성 → 목록 반영」 흐름 유지
  const demoPosts = useDemoPosts(board);

  if (!config) return <Navigate to={PATH.NOT_FOUND} replace />;

  const demoFiltered: Post[] = demoPosts
    .filter((post) => {
      if (keyword && !post.title.includes(keyword)) return false;
      if (!filter) return true;
      // 묻고답하기의 데모 글은 아직 답변 전이므로 '질문' 탭에만 나타난다
      if (config.hasStatus) return filter === '질문';
      return post.category === filter;
    })
    .map((post) => (config.hasStatus ? { ...post, status: '답변대기' as const } : post));

  // 새 글은 항상 최신이므로 1페이지 맨 위에만 붙인다
  const items: Post[] = [...(page === 1 ? demoFiltered : []), ...(data?.items ?? [])];
  const total = (data?.total ?? 0) + demoFiltered.length;

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const reset = (fn: () => void) => {
    fn();
    setPage(1);
  };

  const filterOptions = config.filters ? [{ value: '', label: '전체' }, ...config.filters] : null;

  return (
    <PageLayout title={config.bannerTitle ?? config.title} description={config.description}>
      <SearchArea>
        <SearchBar
          placeholder="검색어를 입력해주세요."
          onSearch={(value) => reset(() => setKeyword(value))}
        />
      </SearchArea>

      {(filterOptions || config.writable) && (
        <FilterRow>
          {filterOptions ? (
            <FilterTabs role="tablist" aria-label="게시글 분류">
              {filterOptions.map((option) => (
                <FilterTab
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === option.value}
                  $active={filter === option.value}
                  onClick={() => reset(() => setFilter(option.value))}
                >
                  {option.label}
                </FilterTab>
              ))}
            </FilterTabs>
          ) : (
            <span aria-hidden />
          )}

          {config.writable && config.writePath && (
            <Button as={Link} to={config.writePath} size="medium">
              글 작성
            </Button>
          )}
        </FilterRow>
      )}

      <Toolbar>
        <Total>총 {total}개</Total>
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
      </Toolbar>

      {isPending ? (
        <Loading />
      ) : items.length === 0 ? (
        <EmptyState
          message={keyword ? '검색 결과가 없습니다' : '등록된 게시글이 없습니다'}
          hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
        />
      ) : (
        <>
          <List>
            {items.map((post, index) => (
              <li key={post.id}>
                <Row to={`${config.listPath}/${post.id}`}>
                  <Index $pinned={post.pinned}>
                    {post.pinned ? '공지' : total - ((page - 1) * PAGE_SIZE + index)}
                  </Index>
                  <Title>{post.title}</Title>
                  <Cell>{post.date}</Cell>
                  {config.hasStatus ? (
                    <StatusText $done={post.status === '답변완료'}>
                      {post.pinned ? '파일' : (post.status ?? '')}
                    </StatusText>
                  ) : (
                    <FileMark aria-label={post.hasFile ? '첨부파일 있음' : undefined}>
                      {post.hasFile ? '파일' : ''}
                    </FileMark>
                  )}
                </Row>
              </li>
            ))}
          </List>
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </PageLayout>
  );
};

export default BoardListPage;
