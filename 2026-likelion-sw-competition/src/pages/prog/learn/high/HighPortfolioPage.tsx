import styled from '@emotion/styled';
import ContentCard from '@/components/common/ContentCard';
import EmptyState from '@/components/common/EmptyState';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { HIGH_PORTFOLIOS } from '@/mocks/fixtures/learn-basic';
import { PATH, toPath } from '@/routes/paths';

/**
 * PROG_002-03a · 수행길 > 배움마당 고등 「포트폴리오」 목록 (Figma 41:26354).
 *
 * 활동 산출물 카드 그리드. 카드를 누르면 상세(HighPortfolioDetailPage)로 이동한다.
 */

const Grid = styled.ul`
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

const HighPortfolioPage = () => (
  <LearnShell target="high" activity="portfolio">
    {HIGH_PORTFOLIOS.length > 0 ? (
      <Grid>
        {HIGH_PORTFOLIOS.map((item) => (
          <li key={item.id}>
            <ContentCard
              to={toPath(PATH.PROG.LEARN_ACTIVITY_DETAIL, {
                target: 'high',
                activity: 'portfolio',
                itemId: item.id,
              })}
              title={item.title}
              category={item.category}
              date={item.date}
              thumbnailUrl={item.thumbnailUrl}
            />
          </li>
        ))}
      </Grid>
    ) : (
      <EmptyState
        message="등록된 포트폴리오가 없습니다"
        hint="활동 산출물이 등록되면 이곳에서 확인할 수 있습니다."
      />
    )}
  </LearnShell>
);

export default HighPortfolioPage;
