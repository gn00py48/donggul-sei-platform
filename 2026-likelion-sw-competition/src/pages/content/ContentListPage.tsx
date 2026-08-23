import { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getContents } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import ContentCard from '@/components/common/ContentCard';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import Loading from '@/components/common/Loading';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import Thumbnail from '@/components/common/Thumbnail';
import PageLayout from '@/components/layout/PageLayout';
import { CONTENT_CATEGORIES } from '@/mocks/fixtures/content';
import { useContentPage } from '@/hooks/useContentPage';
import { PATH } from '@/routes/paths';
import * as S from './ContentListPage.styled';

/**
 * 공덕나눔 6 · 결실마당 4 · 연등모임 2 — 총 12개 목록 화면을 담당하는 공통 페이지.
 * 화면별 차이는 constants/contentPages.ts 설정으로만 표현한다.
 * - 일반형 : 검색 + 총 건수 + 필터 칩 + 카드 그리드 (Figma CONT/RSLT/CLUB 목록)
 * - 자료집형(fileBased) : 검색·필터 없이 자료집 카드 그리드 (Figma RSLT_004)
 */
const ContentListPage = () => {
  const { config, listPath } = useContentPage();

  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('');
  const [keyword, setKeyword] = useState('');

  const pageSize = config?.pageSize ?? 9;

  const filterOptions: FilterOption[] = useMemo(() => {
    const categories = config ? (CONTENT_CATEGORIES[config.fixture] ?? []) : [];
    return [{ value: '', label: '전체' }, ...categories.map((c) => ({ value: c, label: c }))];
  }, [config]);

  const { data, isPending } = useQuery({
    queryKey: queryKeys.contents.list(config?.fixture ?? '', { page, category: filter, keyword }),
    queryFn: () =>
      getContents(config!.fixture, { page, size: pageSize, category: filter, keyword }),
    enabled: Boolean(config),
  });

  // 설정에 없는 카테고리로 들어오면 404
  if (!config) return <Navigate to={PATH.NOT_FOUND} replace />;

  const resetAndSet = (fn: () => void) => {
    fn();
    setPage(1);
  };

  const totalPages = data ? Math.max(1, Math.ceil(data.total / pageSize)) : 1;

  return (
    <PageLayout title={config.title} description={config.description}>
      {/* 자료집형에는 검색·건수·필터가 없다 (Figma 성과 자료집 기준) */}
      {!config.fileBased && (
        <>
          <SearchBar onSearch={(value) => resetAndSet(() => setKeyword(value))} />

          <S.Toolbar>
            <S.Total>총 {data?.total ?? 0}건</S.Total>
          </S.Toolbar>

          <FilterChips
            options={filterOptions}
            value={filter}
            onChange={(value) => resetAndSet(() => setFilter(value))}
          />
        </>
      )}

      {isPending ? (
        <Loading />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          message={keyword ? '검색 결과가 없습니다' : '등록된 콘텐츠가 없습니다'}
          hint={keyword ? '다른 검색어로 다시 시도해 주세요.' : undefined}
        />
      ) : config.fileBased ? (
        <S.FileGrid $columns={4}>
          {data.items.map((item) => (
            <li key={item.id}>
              <S.FileCard to={`${listPath}/${item.id}`}>
                <Thumbnail src={item.thumbnailUrl} label={item.category} />
                <S.FileCardBody>
                  <S.FileCardLabel>{item.category}</S.FileCardLabel>
                  <S.FileCardTitle>{item.title}</S.FileCardTitle>
                  <S.FileCardMeta>PDF · {item.fileSize}</S.FileCardMeta>
                </S.FileCardBody>
              </S.FileCard>
            </li>
          ))}
        </S.FileGrid>
      ) : (
        <S.CardGrid $columns={config.ratio ? 4 : 3}>
          {data.items.map((item) => (
            <li key={item.id}>
              {/* 목록 전용 화면(listOnly)은 상세 라우트가 없어 카드가 제자리에 머문다 */}
              <ContentCard
                to={config.listOnly ? listPath : `${listPath}/${item.id}`}
                title={item.title}
                category={
                  config.labelField === 'author' ? (item.author ?? item.category) : item.category
                }
                date={item.date}
                ratio={config.ratio}
                thumbnailUrl={item.thumbnailUrl}
              />
            </li>
          ))}
        </S.CardGrid>
      )}

      <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
    </PageLayout>
  );
};

export default ContentListPage;
