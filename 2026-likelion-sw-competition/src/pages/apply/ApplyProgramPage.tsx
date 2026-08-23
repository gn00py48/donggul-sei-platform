import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Loading from '@/components/common/Loading';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';
import { useIsLoggedIn } from '@/stores/useAuthStore';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';
import type { Program, ProgramStatus } from '@/types';

const PAGE_SIZE = 8;

/** 상단 고정 안내 (Figma APLY_001 의 '공지' 행) */
const PINNED = [
  { id: -1, title: '신청 후 불참 시 불이익이 있을 수 있습니다.', date: '2026.05.18' },
  { id: -2, title: '신청 시 날짜에 유의해주세요.', date: '2026.05.18' },
];

const STATUS_TONE: Record<ProgramStatus, 'primary' | 'success' | 'warning' | 'neutral'> = {
  모집중: 'primary',
  진행중: 'success',
  접수예정: 'warning',
  종료: 'neutral',
};

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x4};
`;

const Total = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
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
`;

const Divider = styled.span`
  width: 1px;
  height: 0.75rem;
  background-color: ${({ theme }) => theme.colors.border};
`;

const Scroller = styled.div`
  overflow-x: auto;
`;

const Table = styled.ul`
  min-width: 52rem;
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const GRID = '5rem 5.5rem 1fr 11rem 5rem 6rem';

const Head = styled.div`
  display: grid;
  grid-template-columns: ${GRID};
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Row = styled.div<{ $pinned?: boolean }>`
  display: grid;
  grid-template-columns: ${GRID};
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background-color: ${({ theme, $pinned }) => ($pinned ? theme.colors.background : 'transparent')};
`;

const HeadCell = styled.span<{ $left?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: ${({ $left }) => ($left ? 'left' : 'center')};
`;

const Cell = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: center;
`;

const Title = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
`;

/** APLY_001 · 인연신청 > 참여신청 — Figma 게시판형 목록 */
const ApplyProgramPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const isLoggedIn = useIsLoggedIn();
  const addApplication = useDemoStore((state) => state.addApplication);
  const [keyword, setKeyword] = useState('');
  const [sort, setSort] = useState<'latest' | 'views'>('latest');
  const [page, setPage] = useState(1);

  const { data, isPending } = useQuery({
    queryKey: queryKeys.programs.list({ keyword, view: 'apply' }),
    queryFn: () => getPrograms({ keyword }),
  });

  const sorted = useMemo(() => {
    const list: Program[] = data ?? [];
    // '조회순' 대응 데이터가 없어 마감 임박(D-day) 순으로 대신 정렬한다
    if (sort === 'views') {
      return [...list].sort((a, b) => (a.dday ?? 999) - (b.dday ?? 999));
    }
    return list;
  }, [data, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  /** 서버가 없으므로 신청을 데모 저장소에 기록하고 신청 내역으로 안내한다 */
  const apply = (program: Program) => {
    if (!isLoggedIn) {
      toast('로그인 후 신청할 수 있습니다', 'warning');
      navigate(PATH.AUTH.LOGIN);
      return;
    }
    addApplication({
      type: '프로그램',
      title: program.title,
      status: '승인대기',
      body: `${program.title} (${program.target}) 참여 신청입니다. 운영팀 검토 후 승인 여부가 순차적으로 안내됩니다.`,
    });
    toast('신청이 접수되었습니다. 신청 내역에서 확인해 주세요', 'success');
    navigate(PATH.APLY.HISTORY);
  };

  return (
    <PageLayout title="참여신청" description="SW·AI 가치확산 프로그램과 행사를 신청할 수 있습니다.">
      <SearchBar
        placeholder="검색어를 입력해주세요."
        onSearch={(value) => {
          setKeyword(value);
          setPage(1);
        }}
      />

      <Toolbar>
        <Total>총 {sorted.length}개</Total>
        <SortGroup>
          <SortButton type="button" $active={sort === 'latest'} onClick={() => setSort('latest')}>
            최신순
          </SortButton>
          <Divider aria-hidden />
          <SortButton type="button" $active={sort === 'views'} onClick={() => setSort('views')}>
            마감임박순
          </SortButton>
        </SortGroup>
      </Toolbar>

      {isPending ? (
        <Loading />
      ) : sorted.length === 0 ? (
        <EmptyState
          message={keyword ? '검색 결과가 없습니다' : '신청 가능한 프로그램이 없습니다'}
        />
      ) : (
        <>
          <Scroller>
            <Table>
              <li>
                <Head>
                  <HeadCell>번호</HeadCell>
                  <HeadCell>상태</HeadCell>
                  <HeadCell $left>제목</HeadCell>
                  <HeadCell>신청 기간</HeadCell>
                  <HeadCell>남은 기간</HeadCell>
                  <HeadCell>신청</HeadCell>
                </Head>
              </li>

              {page === 1 &&
                PINNED.map((notice) => (
                  <li key={notice.id}>
                    <Row $pinned>
                      <Cell>공지</Cell>
                      <Center>
                        <Badge tone="neutral">안내</Badge>
                      </Center>
                      <Title>{notice.title}</Title>
                      <Cell>—</Cell>
                      <Cell>—</Cell>
                      <Cell>—</Cell>
                    </Row>
                  </li>
                ))}

              {visible.map((program, index) => {
                const closed = program.status === '종료';
                return (
                  <li key={program.id}>
                    <Row>
                      <Cell>{sorted.length - ((page - 1) * PAGE_SIZE + index)}</Cell>
                      <Center>
                        <Badge tone={STATUS_TONE[program.status]}>{program.status}</Badge>
                      </Center>
                      <Title>
                        {program.title} ({program.target})
                      </Title>
                      <Cell>{program.applyPeriod}</Cell>
                      <Cell>{program.dday !== undefined ? `D-${program.dday}` : '—'}</Cell>
                      <Center>
                        <Button
                          type="button"
                          size="small"
                          variant={closed ? 'outline' : 'primary'}
                          disabled={closed}
                          onClick={() => apply(program)}
                        >
                          {closed ? '마감' : '신청하기'}
                        </Button>
                      </Center>
                    </Row>
                  </li>
                );
              })}
            </Table>
          </Scroller>
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </PageLayout>
  );
};

export default ApplyProgramPage;
