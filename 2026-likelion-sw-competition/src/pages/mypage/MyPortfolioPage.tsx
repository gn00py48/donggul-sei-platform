/** MYPG_005 · 마이보리수 > 나의 포트폴리오 */
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import Thumbnail from '@/components/common/Thumbnail';
import PageLayout from '@/components/layout/PageLayout';
import { PORTFOLIO_ITEMS } from '@/mocks/fixtures/mypage';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x8} ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.heading08};
  margin-top: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Source = styled.p`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const DateText = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const RemoveRow = styled.div`
  margin-top: ${({ theme }) => theme.spacing.x2};
`;

/** 데모 저장소 항목과 목업을 한 목록으로 합친 카드 */
interface CardItem {
  id: number;
  title: string;
  source: string;
  date: string;
  tag: string;
  thumbnailUrl?: string;
  /** 시연 중 직접 담은 항목 여부 — 삭제 버튼 노출 기준 */
  mine: boolean;
}

const MyPortfolioPage = () => {
  const portfolio = useDemoStore((state) => state.portfolio);
  const toast = useToast();

  /** 시연 중 담은 항목이 앞에 온다 */
  const items: CardItem[] = [
    ...portfolio.map((item) => ({ ...item, tag: item.tag ?? '기록', mine: true })),
    ...PORTFOLIO_ITEMS.map((item) => ({ ...item, mine: false })),
  ];

  /** 저장소에 삭제 액션이 없어 setState 로 직접 걸러낸다 (localStorage 에도 반영) */
  const remove = (id: number) => {
    useDemoStore.setState((state) => ({
      portfolio: state.portfolio.filter((entry) => entry.id !== id),
    }));
    toast('포트폴리오에서 삭제했습니다', 'success');
  };

  return (
    <PageLayout
      title="나의 포트폴리오"
      description="참여한 프로그램과 산출물이 포트폴리오로 자동 축적됩니다."
    >
      <RequireAuth>
        {items.length === 0 ? (
          <EmptyState
            message="축적된 항목이 없습니다"
            hint="프로그램에 참여하면 산출물과 수료 기록이 자동으로 쌓입니다."
          />
        ) : (
          <Grid>
            {items.map((item) => (
              <Card key={`${item.mine ? 'demo' : 'mock'}-${item.id}`}>
                <Thumbnail src={item.thumbnailUrl} label={item.tag} radius="0.75rem" />
                <Title>{item.title}</Title>
                <Source>{item.source}</Source>
                <DateText>{item.date}</DateText>
                {item.mine && (
                  <RemoveRow>
                    <Button
                      type="button"
                      variant="outline"
                      size="small"
                      onClick={() => remove(item.id)}
                    >
                      삭제
                    </Button>
                  </RemoveRow>
                )}
              </Card>
            ))}
          </Grid>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default MyPortfolioPage;
