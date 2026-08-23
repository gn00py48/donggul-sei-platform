/** PROG_002-04a · 수행길 > 배움마당 대학생 취업 수기 목록 (Figma 41:24564) */
import { useState } from 'react';
import styled from '@emotion/styled';
import ContentCard from '@/components/common/ContentCard';
import EmptyState from '@/components/common/EmptyState';
import FilterChips from '@/components/common/FilterChips';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { CAREER_STORIES } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';

const PAGE_SIZE = 6;

/** 직무 필터 칩 — 수기에 등장하는 직무를 그대로 모아 만든다 */
const JOB_FILTERS = [
  { value: '', label: '전체' },
  ...[...new Set(CAREER_STORIES.map((story) => story.job))].map((job) => ({
    value: job,
    label: job,
  })),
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

const FilterWrap = styled.div`
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

const CardGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const UnivCareerPage = () => {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [job, setJob] = useState('');
  const [sort, setSort] = useState<'latest' | 'views'>('latest');

  const reset = (fn: () => void) => {
    fn();
    setPage(1);
  };

  const filtered = CAREER_STORIES.filter(
    (story) => story.title.includes(keyword) && (!job || story.job === job),
  ).sort((a, b) =>
    sort === 'views' ? b.views - a.views : b.id - a.id,
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <LearnShell target="univ" activity="career">
      <Intro>
        <IntroTitle>선배님들의 취업 수기를 한 눈에 확인하세요</IntroTitle>
        <IntroDesc>취업 수기 모음집</IntroDesc>
      </Intro>

      <SearchBar
        placeholder="검색어를 입력해주세요."
        onSearch={(value) => reset(() => setKeyword(value))}
      />

      <FilterWrap>
        <FilterChips
          options={JOB_FILTERS}
          value={job}
          onChange={(value) => reset(() => setJob(value))}
          label="직무 필터"
        />
      </FilterWrap>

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
          message={keyword ? '검색 결과가 없습니다' : '등록된 수기가 없습니다'}
          hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
        />
      ) : (
        <>
          <CardGrid>
            {paged.map((story) => (
              <li key={story.id}>
                <ContentCard
                  to={toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, {
                    target: 'univ',
                    activity: 'career',
                    itemId: story.id,
                  })}
                  title={story.title}
                  category={story.job}
                  author={story.author}
                  date={story.date}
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

export default UnivCareerPage;
