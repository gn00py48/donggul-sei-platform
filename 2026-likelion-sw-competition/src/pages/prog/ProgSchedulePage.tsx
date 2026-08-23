import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Badge from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import Loading from '@/components/common/Loading';
import PageLayout from '@/components/layout/PageLayout';

/**
 * PROG_004 · 수행길 > 배움일정.
 * 홈 하단을 필터형으로 정리한 것과 같은 이유로, 월간 캘린더 대신
 * 상태 필터 + 기간 리스트로 구성한다. (일정이 비는 달이 많아 캘린더는 빈 칸이 커진다)
 */
const STATUS_FILTERS: FilterOption[] = [
  { value: '', label: '전체' },
  { value: '모집중', label: '모집중' },
  { value: '접수예정', label: '접수예정' },
  { value: '진행중', label: '진행중' },
  { value: '종료', label: '종료' },
];

const Scroller = styled.div`
  overflow-x: auto;
`;

const List = styled.ul`
  min-width: 58rem;
  margin-top: ${({ theme }) => theme.spacing.x8};
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 5.5rem 1fr 16rem 16rem 5rem;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Meta = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const MetaLabel = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  display: block;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Dday = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
  text-align: right;
`;

const ProgSchedulePage = () => {
  const [status, setStatus] = useState('');
  const { data, isPending } = useQuery({
    queryKey: queryKeys.programs.list({ status, view: 'schedule' }),
    queryFn: () => getPrograms({ status }),
  });

  return (
    <PageLayout title="배움일정" description="모집·운영 일정을 한눈에 확인할 수 있습니다.">
      <FilterChips
        options={STATUS_FILTERS}
        value={status}
        onChange={setStatus}
        label="모집 상태 필터"
      />

      {isPending ? (
        <Loading />
      ) : !data || data.length === 0 ? (
        <EmptyState message="해당 상태의 일정이 없습니다" />
      ) : (
        <Scroller>
          <List>
            {data.map((program) => (
              <li key={program.id}>
                <Row>
                  <Badge
                    tone={
                      program.status === '모집중'
                        ? 'primary'
                        : program.status === '진행중'
                          ? 'success'
                          : program.status === '접수예정'
                            ? 'warning'
                            : 'neutral'
                    }
                  >
                    {program.status}
                  </Badge>
                  <Title>{program.title}</Title>
                  <Meta>
                    <MetaLabel>신청 기간</MetaLabel>
                    {program.applyPeriod}
                  </Meta>
                  <Meta>
                    <MetaLabel>운영 기간</MetaLabel>
                    {program.runPeriod}
                  </Meta>
                  <Dday>{program.dday !== undefined ? `D-${program.dday}` : '—'}</Dday>
                </Row>
              </li>
            ))}
          </List>
        </Scroller>
      )}
    </PageLayout>
  );
};

export default ProgSchedulePage;
