import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Loading from '@/components/common/Loading';
import RequireAdmin from '@/components/common/RequireAdmin';
import PageLayout from '@/components/layout/PageLayout';
import { ADMIN_BANNER } from '@/constants/admin';
import { useToast } from '@/stores/useToastStore';
import { downloadMockFile, notifyMock } from '@/utils/prototype';
import type { ProgramStatus } from '@/types';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';

/**
 * ADMN_001 · 운영관리 > 프로그램 관리.
 * 화면설계서에는 화면 ID만 있고 시안이 없어, 기능정의서의
 * "프로그램 등록·수정·모집 상태 관리" 정의에 맞춰 목록형으로 구성했다.
 */
const STATUS_TONE: Record<ProgramStatus, 'primary' | 'success' | 'warning' | 'neutral'> = {
  모집중: 'primary',
  진행중: 'success',
  접수예정: 'warning',
  종료: 'neutral',
};

/** 모집 상태는 접수예정 → 모집중 → 진행중 → 종료 순으로만 넘어간다 */
const NEXT_STATUS: Record<ProgramStatus, ProgramStatus | null> = {
  접수예정: '모집중',
  모집중: '진행중',
  진행중: '종료',
  종료: null,
};

const Scroller = styled.div`
  overflow-x: auto;
`;

const Table = styled.ul`
  min-width: 60rem;
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Head = styled.div`
  display: grid;
  grid-template-columns: 6rem 1fr 7rem 11rem 11rem 12rem;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 6rem 1fr 7rem 11rem 11rem 12rem;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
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
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const AdminProgramPage = () => {
  const { data, isPending } = useQuery({
    queryKey: queryKeys.programs.list({ view: 'admin' }),
    queryFn: () => getPrograms({}),
  });

  const toast = useToast();
  const [overrides, setOverrides] = useState<Record<number, ProgramStatus>>({});

  const advance = (id: number, current: ProgramStatus) => {
    const next = NEXT_STATUS[current];
    if (!next) return;
    setOverrides((prev) => ({ ...prev, [id]: next }));
    toast(`모집 상태를 '${next}' 로 변경했습니다`, 'success');
  };

  return (
    <PageLayout
      title={ADMIN_BANNER.title}
      description={ADMIN_BANNER.description}
      showTabBar={false}
    >
      <RequireAdmin>
        <AdminSectionNav />

        <S.Toolbar>
          <S.Total>총 {data?.length ?? 0}개 프로그램</S.Total>
          <S.CardActions>
            {/* 목업 명단이지만 실제 브라우저 다운로드가 일어난다 */}
            <Button
              size="medium"
              variant="outline"
              onClick={() => downloadMockFile('프로그램 신청 현황.xlsx')}
            >
              신청 현황 내보내기
            </Button>
            <Button
              size="medium"
              onClick={() => notifyMock('실제 서비스에서는 프로그램 등록 폼이 열립니다')}
            >
              프로그램 등록
            </Button>
          </S.CardActions>
        </S.Toolbar>

        {isPending ? (
          <Loading />
        ) : !data || data.length === 0 ? (
          <EmptyState message="등록된 프로그램이 없습니다" />
        ) : (
          <Scroller>
            <Table>
              <li>
                <Head>
                  <HeadCell>상태</HeadCell>
                  <HeadCell $left>프로그램명</HeadCell>
                  <HeadCell>대상</HeadCell>
                  <HeadCell>신청 기간</HeadCell>
                  <HeadCell>운영 기간</HeadCell>
                  <HeadCell>관리</HeadCell>
                </Head>
              </li>
              {data.map((program) => {
                const status = overrides[program.id] ?? program.status;
                const next = NEXT_STATUS[status];
                return (
                  <li key={program.id}>
                    <Row>
                      <Center>
                        <Badge tone={STATUS_TONE[status]}>{status}</Badge>
                      </Center>
                      <Title>{program.title}</Title>
                      <Cell>{program.target}</Cell>
                      <Cell>{program.applyPeriod}</Cell>
                      <Cell>{program.runPeriod}</Cell>
                      <Center>
                        <Button
                          size="small"
                          variant="outline"
                          onClick={() =>
                            notifyMock(
                              `실제 서비스에서는 「${program.title}」 정보를 수정할 수 있습니다`,
                            )
                          }
                        >
                          수정
                        </Button>
                        <Button
                          size="small"
                          disabled={!next}
                          onClick={() => advance(program.id, status)}
                        >
                          {next ? `${next}으로` : '완료됨'}
                        </Button>
                      </Center>
                    </Row>
                  </li>
                );
              })}
            </Table>
          </Scroller>
        )}
      </RequireAdmin>
    </PageLayout>
  );
};

export default AdminProgramPage;
