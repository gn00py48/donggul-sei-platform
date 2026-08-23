import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import RequireAdmin from '@/components/common/RequireAdmin';
import PageLayout from '@/components/layout/PageLayout';
import { ADMIN_BANNER } from '@/constants/admin';
import {
  ADMIN_POSTS,
  ADMIN_PROGRAM_STATS,
  ADMIN_RECENT_FEED,
  ADMIN_SUMMARY,
} from '@/mocks/fixtures/admin';
import { PATH, toPath } from '@/routes/paths';
import { downloadMockFile } from '@/utils/prototype';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';
import { transientProps } from '@/styles/transientProps';

/**
 * ADMN_005 · 운영관리 > 성과 대시보드.
 * 화면설계서에는 화면 ID만 있고 시안이 없어, 기능정의서의
 * "신청 건수·승인 대기·콘텐츠 수 집계" 정의를 기준으로 구성했다.
 * 처리해야 할 항목은 바로 이동할 수 있도록 링크로 연결했다.
 * 목업 데이터는 fixtures/admin.ts 에서 가져온다.
 */

const SummaryGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const SummaryCard = styled(Link, transientProps)<{ $urgent?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x8};
  border-radius: ${({ theme }) => theme.radius.xl};
  background-color: ${({ theme, $urgent }) =>
    $urgent ? theme.colors.accentSurface : theme.colors.primarySurface};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
`;

const SummaryLabel = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SummaryValue = styled.span`
  ${({ theme }) => theme.typography.heading03};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Unit = styled.span`
  ${({ theme }) => theme.typography.body01Regular};
  margin-left: 0.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: ${({ theme }) => theme.spacing.x8};
`;

const Panel = styled.div`
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};

  & + & {
    margin-top: ${({ theme }) => theme.spacing.x4};
  }
`;

const StatLabel = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  width: 4.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Bar = styled.div`
  flex: 1;
  height: 0.625rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  overflow: hidden;
`;

const Fill = styled.div<{ $ratio: number }>`
  width: ${({ $ratio }) => $ratio}%;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const StatValue = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  width: 2.5rem;
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: right;
`;

const FeedRow = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x2};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const FeedType = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  width: 5rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const FeedTitle = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const FeedAt = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 소제목 오른쪽에 내보내기 버튼을 나란히 놓는 행 — BlockTitle 의 위아래 여백을 행이 대신 가진다 */
const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  margin: ${({ theme }) => theme.spacing.x12} 0 ${({ theme }) => theme.spacing.x5};

  > h2 {
    margin: 0;
  }
`;

const AdminDashboardPage = () => (
  <PageLayout title={ADMIN_BANNER.title} description={ADMIN_BANNER.description} showTabBar={false}>
    <RequireAdmin>
      <AdminSectionNav />

      <SummaryGrid>
        {ADMIN_SUMMARY.map((item) => (
          <li key={item.label}>
            <SummaryCard to={item.to} $urgent={item.urgent}>
              <SummaryLabel>{item.label}</SummaryLabel>
              <SummaryValue>
                {item.value}
                <Unit>{item.unit}</Unit>
              </SummaryValue>
            </SummaryCard>
          </li>
        ))}
      </SummaryGrid>

      <TitleRow>
        <S.BlockTitle>운영 현황</S.BlockTitle>
        {/* 목업 보고서지만 실제 브라우저 다운로드가 일어난다 */}
        <Button
          size="small"
          variant="outline"
          onClick={() => downloadMockFile('2026 상반기 성과 보고.xlsx')}
        >
          보고서 내보내기
        </Button>
      </TitleRow>
      <Split>
        <Panel>
          {ADMIN_PROGRAM_STATS.map((stat) => (
            <StatRow key={stat.label}>
              <StatLabel>{stat.label}</StatLabel>
              <Bar>
                <Fill $ratio={stat.ratio} />
              </Bar>
              <StatValue>{stat.value}개</StatValue>
            </StatRow>
          ))}
        </Panel>

        <Panel>
          {ADMIN_RECENT_FEED.map((item) => (
            <FeedRow key={item.title} to={item.to}>
              <FeedType>{item.type}</FeedType>
              <FeedTitle>{item.title}</FeedTitle>
              <FeedAt>{item.at}</FeedAt>
            </FeedRow>
          ))}
        </Panel>
      </Split>

      {/* ADMN_004-02 게시물 수정 진입점 — 등록된 게시물에서 바로 수정 화면으로 이동 */}
      <S.BlockTitle>게시물 수정</S.BlockTitle>
      <S.CardList>
        {ADMIN_POSTS.map((post) => (
          <li key={post.id}>
            <S.Card>
              <Badge tone="neutral">{post.board}</Badge>
              <S.CardBody>
                <S.CardTitle>{post.title}</S.CardTitle>
                <S.CardMeta>
                  <span>{post.author}</span>
                  <span>{post.createdAt}</span>
                </S.CardMeta>
              </S.CardBody>
              <S.CardActions>
                <Button
                  as={Link}
                  to={toPath(PATH.ADMN.POST_EDIT, { postId: post.id })}
                  size="small"
                  variant="outline"
                >
                  수정
                </Button>
              </S.CardActions>
            </S.Card>
          </li>
        ))}
      </S.CardList>
    </RequireAdmin>
  </PageLayout>
);

export default AdminDashboardPage;
