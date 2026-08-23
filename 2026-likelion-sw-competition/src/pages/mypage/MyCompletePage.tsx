/** MYPG_004 · 마이보리수 > 수료 내역 */
import { useState } from 'react';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import FilterChips from '@/components/common/FilterChips';
import RequireAuth from '@/components/common/RequireAuth';
import Thumbnail from '@/components/common/Thumbnail';
import PageLayout from '@/components/layout/PageLayout';
import { COMPLETE_STATS, COMPLETIONS, type CompletionItem } from '@/mocks/fixtures/mypage';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';
import { downloadMockFile } from '@/utils/prototype';

/** 필터 칩 — Figma의 「수료 완료 / 수료증 발급」 토글 */
const FILTERS = [
  { value: '', label: '수료 완료' },
  { value: 'cert', label: '수료증 발급' },
];

/* ── 요약 통계 카드 4장 ── */

const StatGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x4};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const StatCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const StatLabel = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const StatValue = styled.p`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};

  span {
    ${({ theme }) => theme.typography.body02Regular};
    margin-left: ${({ theme }) => theme.spacing.x1};
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

/* ── 강의형 수료 리스트 ── */

const Toolbar = styled.div`
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x5};
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const Row = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  padding: ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const ThumbBox = styled.div`
  flex-shrink: 0;
  width: 8rem;

  ${({ theme }) => theme.media.mobile} {
    display: none;
  }
`;

const RowBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  min-width: 0;
`;

const Category = styled.p`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Bar = styled.div`
  height: 0.375rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  overflow: hidden;
`;

const Fill = styled.div<{ $percent: number }>`
  width: ${({ $percent }) => $percent}%;
  height: 100%;
  border-radius: inherit;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const RowAside = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing.x2};
  flex-shrink: 0;
`;

const Percent = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Meta = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

/** 수료증·포트폴리오 버튼 묶음 */
const CertActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const MyCompletePage = () => {
  const [filter, setFilter] = useState('');
  const toast = useToast();
  const certificates = useDemoStore((state) => state.certificates);
  const issueCertificate = useDemoStore((state) => state.issueCertificate);
  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const portfolio = useDemoStore((state) => state.portfolio);

  /** 목업 발급 여부에 시연 중 발급한 항목을 더해 판단한다 */
  const isIssued = (item: CompletionItem) =>
    item.certificateIssued || certificates.includes(item.id);

  /** 시연 중 새로 발급한 수료증 수 — 요약 카드에 합산해 보여준다 */
  const newlyIssued = COMPLETIONS.filter(
    (item) => !item.certificateIssued && certificates.includes(item.id),
  ).length;

  const items = filter === 'cert' ? COMPLETIONS.filter(isIssued) : COMPLETIONS;

  /** 수료증 발급 — 발급 상태를 남기고 실제 파일 내려받기까지 수행한다 */
  const issue = (item: CompletionItem) => {
    issueCertificate(item.id);
    downloadMockFile(`수료증_${item.title}.pdf`);
  };

  /** 수료 항목을 포트폴리오에 담는다 (중복 담기 방지) */
  const addToPortfolio = (item: CompletionItem) => {
    const title = `${item.title} 수료`;
    if (portfolio.some((entry) => entry.title === title)) {
      toast('이미 포트폴리오에 담긴 항목입니다', 'warning');
      return;
    }
    addPortfolio({ title, source: '수행길 · 배움마당', tag: '수료' });
    toast('포트폴리오에 담았습니다. 나의 포트폴리오에서 확인해 주세요', 'success');
  };

  return (
    <PageLayout
      title="수료 내역"
      description="이수를 완료한 프로그램과 수료증을 확인할 수 있습니다."
    >
      <RequireAuth>
        <StatGrid>
          <StatCard>
            <StatLabel>수료 완료</StatLabel>
            <StatValue>
              {COMPLETE_STATS.completed}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>수료증 발급</StatLabel>
            <StatValue>
              {COMPLETE_STATS.certificates + newlyIssued}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>이수 프로그램</StatLabel>
            <StatValue>
              {COMPLETE_STATS.programs}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>누적 이수 시간</StatLabel>
            <StatValue>
              {COMPLETE_STATS.totalHours}
              <span>시간</span>
            </StatValue>
          </StatCard>
        </StatGrid>

        <Toolbar>
          <FilterChips
            options={FILTERS}
            value={filter}
            onChange={setFilter}
            label="수료 내역 필터"
          />
        </Toolbar>

        {items.length === 0 ? (
          <EmptyState
            message="수료한 과정이 없습니다"
            hint="프로그램을 이수하면 자동으로 기록됩니다."
          />
        ) : (
          <List>
            {items.map((item) => (
              <Row key={item.id}>
                <ThumbBox>
                  <Thumbnail src={item.thumbnailUrl} label="강의" radius="0.5rem" />
                </ThumbBox>
                <RowBody>
                  <Category>{item.category}</Category>
                  <Title>{item.title}</Title>
                  <Bar>
                    <Fill $percent={item.progress} />
                  </Bar>
                </RowBody>
                <RowAside>
                  <Percent>{item.progress}%</Percent>
                  <Meta>
                    {item.lectureCount}강 · {item.hours}시간 · 이수일 {item.completedAt}
                  </Meta>
                  <CertActions>
                    {isIssued(item) && <Badge tone="success">발급 완료</Badge>}
                    <Button type="button" variant="outline" size="small" onClick={() => issue(item)}>
                      {isIssued(item) ? '수료증 재발급' : '수료증 발급'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="small"
                      onClick={() => addToPortfolio(item)}
                    >
                      포트폴리오 담기
                    </Button>
                  </CertActions>
                </RowAside>
              </Row>
            ))}
          </List>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default MyCompletePage;
