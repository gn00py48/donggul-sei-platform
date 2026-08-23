/** MYPG_001 · 마이보리수 > 내 프로그램 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import FilterChips from '@/components/common/FilterChips';
import RequireAuth from '@/components/common/RequireAuth';
import Thumbnail from '@/components/common/Thumbnail';
import PageLayout from '@/components/layout/PageLayout';
import {
  GROWTH,
  GROWTH_STAGES,
  growthStageIndex,
  LECTURE_STATS,
  MY_LECTURES,
  type MyLectureItem,
} from '@/mocks/fixtures/mypage';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { notifyMock } from '@/utils/prototype';

/** 필터 칩 — Figma의 「이수 현황 / 저장한 강의」 토글 */
const FILTERS = [
  { value: '', label: '이수 현황' },
  { value: 'saved', label: '저장한 강의' },
];

/* ── 상단: 프로필 + 성장 게이지 (MYPG_003 과 동일 구성) ── */

const Hero = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  font-size: 1.5rem;
  font-weight: 600;
`;

const ProfileBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const Name = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Affiliation = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const GrowthCard = styled(Card)`
  flex-direction: column;
  align-items: stretch;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const GrowthLabel = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const GrowthRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const StageName = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.primary};
`;

const ScoreText = styled.p`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};

  span {
    color: ${({ theme }) => theme.colors.textTertiary};
  }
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

const Scale = styled.ol`
  display: flex;
  justify-content: space-between;
`;

const ScaleItem = styled.li<{ $current: boolean }>`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme, $current }) => ($current ? theme.colors.textPrimary : theme.colors.textTertiary)};
  font-weight: ${({ $current }) => ($current ? 700 : 400)};
`;

/* ── 나의 강의실 ── */

const BlockTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin: ${({ theme }) => theme.spacing.x12} 0 ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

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

const MyProgramPage = () => {
  const user = useAuthStore((state) => state.user);
  const [filter, setFilter] = useState('');

  const stageIndex = growthStageIndex(GROWTH.score, GROWTH.maxScore);
  const currentStage = GROWTH_STAGES[stageIndex] ?? GROWTH_STAGES[0];
  const lectures = filter === 'saved' ? MY_LECTURES.filter((item) => item.saved) : MY_LECTURES;

  /** 진도에 따라 「시작/이어보기/다시보기」 — 플레이어가 없으므로 무엇이 일어날지 안내한다 */
  const openLecture = (item: MyLectureItem) => {
    notifyMock(`실제 서비스에서는 「${item.title}」 강의실 화면으로 이동합니다`);
  };

  return (
    <PageLayout
      title="내 프로그램"
      description="수강 중인 프로그램과 학습 현황을 확인할 수 있습니다."
    >
      <RequireAuth>
        <Hero>
          <Card>
            <Avatar aria-hidden>{user?.name.slice(0, 1) ?? '보'}</Avatar>
            <ProfileBody>
              <Name>{user?.name ?? '회원'}님</Name>
              <Affiliation>{user?.affiliation ?? '소속 미등록'}</Affiliation>
              <div>
                <Button as={Link} to={PATH.MYPG.ACCOUNT} variant="outline" size="small">
                  정보 수정
                </Button>
              </div>
            </ProfileBody>
          </Card>

          <GrowthCard>
            <GrowthLabel>나의 보리수 성장 단계</GrowthLabel>
            <GrowthRow>
              <StageName>{currentStage}</StageName>
              <ScoreText>
                {GROWTH.score}
                <span>/{GROWTH.maxScore}</span>
              </ScoreText>
            </GrowthRow>
            <Bar>
              <Fill $percent={(GROWTH.score / GROWTH.maxScore) * 100} />
            </Bar>
            <Scale>
              {GROWTH_STAGES.map((stage, index) => (
                <ScaleItem key={stage} $current={index === stageIndex}>
                  {stage}
                </ScaleItem>
              ))}
            </Scale>
          </GrowthCard>
        </Hero>

        <BlockTitle>나의 강의실</BlockTitle>
        <StatGrid>
          <StatCard>
            <StatLabel>이수 완료</StatLabel>
            <StatValue>
              {LECTURE_STATS.completed}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>수강 중</StatLabel>
            <StatValue>
              {LECTURE_STATS.ongoing}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>저장한 강의</StatLabel>
            <StatValue>
              {LECTURE_STATS.saved}
              <span>개</span>
            </StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>누적 학습</StatLabel>
            <StatValue>
              {LECTURE_STATS.total}
              <span>개</span>
            </StatValue>
          </StatCard>
        </StatGrid>

        <Toolbar>
          <FilterChips options={FILTERS} value={filter} onChange={setFilter} label="강의실 필터" />
        </Toolbar>

        {lectures.length === 0 ? (
          <EmptyState
            message="표시할 강의가 없습니다"
            hint="배움마당에서 프로그램을 신청해 보세요."
          />
        ) : (
          <List>
            {lectures.map((item) => (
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
                    {item.lectureCount}강 · {item.hours}시간
                  </Meta>
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => openLecture(item)}
                  >
                    {item.progress === 100 ? '다시보기' : item.progress > 0 ? '이어보기' : '시작하기'}
                  </Button>
                </RowAside>
              </Row>
            ))}
          </List>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default MyProgramPage;
