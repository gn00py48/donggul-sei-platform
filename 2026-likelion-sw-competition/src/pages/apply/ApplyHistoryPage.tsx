/** APLY_003-01 · 인연신청 > 신청 내역 (MYPG_002 와 동일 구성) */
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge, { type BadgeTone } from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import PageLayout from '@/components/layout/PageLayout';
import { APPLY_HISTORY, type ApplyStatus } from '@/mocks/fixtures/mypage';
import { PATH, toPath } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';

const TONE: Record<ApplyStatus, BadgeTone> = {
  접수: 'neutral',
  승인대기: 'warning',
  승인: 'success',
  반려: 'neutral',
};

const Scroller = styled.div`
  overflow-x: auto;
`;

const Table = styled.ul`
  min-width: 40rem;
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Head = styled.div`
  display: grid;
  grid-template-columns: 7rem 1fr 10rem 8rem;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

/** 행 전체가 상세로 이동하는 링크다 */
const Row = styled(Link)`
  display: grid;
  grid-template-columns: 7rem 1fr 10rem 8rem;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primarySurface};
  }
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

const StatusCell = styled.div`
  display: flex;
  justify-content: center;
`;

interface Props {
  /** 마이보리수에서도 같은 화면을 쓴다 */
  title?: string;
  description?: string;
}

const ApplyHistoryPage = ({
  title = '신청 내역',
  description = '신청한 프로그램과 동아리의 진행 상태를 확인합니다.',
}: Props) => {
  const applications = useDemoStore((state) => state.applications);

  /** 시연 중 새로 신청한 항목이 목업 앞(최신)에 온다 */
  const rows = [...applications, ...APPLY_HISTORY];

  return (
    <PageLayout title={title} description={description}>
      <RequireAuth>
        {rows.length === 0 ? (
          <EmptyState
            message="신청 내역이 없습니다"
            hint="인연신청에서 프로그램을 신청해 보세요."
          />
        ) : (
          <Scroller>
            <Table>
              <li>
                <Head>
                  <HeadCell>구분</HeadCell>
                  <HeadCell $left>신청 항목</HeadCell>
                  <HeadCell>신청일</HeadCell>
                  <HeadCell>상태</HeadCell>
                </Head>
              </li>
              {rows.map((item) => (
                <li key={item.id}>
                  <Row to={toPath(PATH.APLY.HISTORY_DETAIL, { applyId: item.id })}>
                    <Cell>{item.type}</Cell>
                    <Title>{item.title}</Title>
                    <Cell>{item.appliedAt}</Cell>
                    <StatusCell>
                      <Badge tone={TONE[item.status]}>{item.status}</Badge>
                    </StatusCell>
                  </Row>
                </li>
              ))}
            </Table>
          </Scroller>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default ApplyHistoryPage;
