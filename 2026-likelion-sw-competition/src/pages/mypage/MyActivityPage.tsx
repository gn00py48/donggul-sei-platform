/** MYPG_003 · 마이보리수 > 활동 이력 */
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import PageLayout from '@/components/layout/PageLayout';
import {
  ACTIVITIES,
  type ActivityItem,
  GROWTH,
  GROWTH_STAGES,
  growthStageIndex,
  STAGE_ACTIVITIES,
} from '@/mocks/fixtures/mypage';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

/* ── 상단: 프로필 + 성장 게이지 (Figma 상단 카드 2장) ── */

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

/* ── 중앙: 보리수 시각화 (Figma 일러스트 영역의 토큰 기반 대체) ── */

const Visual = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-top: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x20} ${({ theme }) => theme.spacing.x6};
  border-radius: ${({ theme }) => theme.radius.xl};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.primaryBg} 0%,
    ${({ theme }) => theme.colors.primarySurface} 100%
  );
  text-align: center;
`;

const VisualStage = styled.p`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const VisualDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ── 하단: 단계 스트립 ── */

const StageStrip = styled.ol`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  margin-top: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  overflow: hidden;

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const StageCell = styled.li<{ $reached: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  text-align: center;

  strong {
    ${({ theme }) => theme.typography.body01Semibold};
    color: ${({ theme, $reached }) =>
      $reached ? theme.colors.primary : theme.colors.textDisabled};
  }

  span {
    ${({ theme }) => theme.typography.body03Regular};
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

/* ── 활동 기록 리스트 ── */

const BlockTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin: ${({ theme }) => theme.spacing.x12} 0 ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const List = styled.ul`
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const RowBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
`;

const RowTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RowSource = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const RowDate = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

const MyActivityPage = () => {
  const user = useAuthStore((state) => state.user);
  const stageIndex = growthStageIndex(GROWTH.score, GROWTH.maxScore);
  const currentStage = GROWTH_STAGES[stageIndex] ?? GROWTH_STAGES[0];

  const toast = useToast();
  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const portfolio = useDemoStore((state) => state.portfolio);

  /** 활동 항목을 포트폴리오에 담는다 (중복 담기 방지) */
  const addToPortfolio = (item: ActivityItem) => {
    if (portfolio.some((entry) => entry.title === item.title)) {
      toast('이미 포트폴리오에 담긴 항목입니다', 'warning');
      return;
    }
    addPortfolio({ title: item.title, source: item.source, tag: item.tag });
    toast('포트폴리오에 담았습니다. 나의 포트폴리오에서 확인해 주세요', 'success');
  };

  return (
    <PageLayout
      title="활동 이력"
      description="참여 기록에 따라 성장하는 나의 보리수를 확인해 보세요."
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

        <Visual>
          <VisualStage>{currentStage}</VisualStage>
          <VisualDesc>활동에 참여할수록 나의 보리수가 자라납니다.</VisualDesc>
        </Visual>

        <StageStrip>
          {STAGE_ACTIVITIES.map((item, index) => (
            <StageCell key={item.stage} $reached={index <= stageIndex}>
              <strong>{item.stage}</strong>
              <span>강의 {item.count}개</span>
            </StageCell>
          ))}
        </StageStrip>

        <BlockTitle>활동 기록</BlockTitle>
        {ACTIVITIES.length === 0 ? (
          <EmptyState
            message="아직 활동 이력이 없습니다"
            hint="프로그램에 참여하면 자동으로 기록됩니다."
          />
        ) : (
          <List>
            {ACTIVITIES.map((item) => (
              <li key={item.id}>
                <Row>
                  <Badge tone="neutral">{item.tag}</Badge>
                  <RowBody>
                    <RowTitle>{item.title}</RowTitle>
                    <RowSource>{item.source}</RowSource>
                  </RowBody>
                  <RowDate>{item.date}</RowDate>
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => addToPortfolio(item)}
                  >
                    포트폴리오 담기
                  </Button>
                </Row>
              </li>
            ))}
          </List>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default MyActivityPage;
