/** PROG_002-05 · 수행길 > 배움마당 교원 AI 윤리교육 목록 (Figma 41:23670) */
import { useState } from 'react';
import styled from '@emotion/styled';
import ContentCard from '@/components/common/ContentCard';
import EmptyState from '@/components/common/EmptyState';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { ETHICS_POSTS } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';

const PAGE_SIZE = 6;

const SearchWrap = styled.div`
  display: flex;
  justify-content: flex-end;

  /* Figma 는 우측 정렬 검색창 — 넓은 화면에서 절반 폭 */
  > form {
    max-width: 28rem;
  }
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x6};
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

const CardGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x10} ${({ theme }) => theme.spacing.x8};

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const TeacherEthicsPage = () => {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [sort, setSort] = useState<'latest' | 'views'>('latest');

  const reset = (fn: () => void) => {
    fn();
    setPage(1);
  };

  const filtered = ETHICS_POSTS.filter((post) => post.title.includes(keyword)).sort((a, b) =>
    sort === 'views' ? b.views - a.views : b.date.localeCompare(a.date) || b.id - a.id,
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <LearnShell target="teacher" activity="ethics">
      <SearchWrap>
        <SearchBar
          placeholder="검색어를 입력해주세요."
          onSearch={(value) => reset(() => setKeyword(value))}
        />
      </SearchWrap>

      <Toolbar>
        <Total>총 {filtered.length}개</Total>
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

      {paged.length === 0 ? (
        <EmptyState
          message={keyword ? '검색 결과가 없습니다' : '등록된 교육 자료가 없습니다'}
          hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
        />
      ) : (
        <>
          <CardGrid>
            {paged.map((post) => (
              <li key={post.id}>
                <ContentCard
                  to={toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, {
                    target: 'teacher',
                    activity: 'ethics',
                    itemId: post.id,
                  })}
                  title={post.title}
                  category="AI 윤리교육"
                  author={post.author}
                  date={post.date}
                />
              </li>
            ))}
          </CardGrid>
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </LearnShell>
  );
};

export default TeacherEthicsPage;
