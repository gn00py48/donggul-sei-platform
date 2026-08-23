import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getTailoredTargets } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Button from '@/components/common/Button';
import { PATH } from '@/routes/paths';
import * as S from '../HomePage.styled';

const TabList = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x3};
  margin-bottom: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Tab = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  height: 3.5rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surfaceMuted};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};

  &:hover {
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.primaryBg};
  }
`;

const Card = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x10};
  padding: ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.accentSurface};
  border-radius: ${({ theme }) => theme.radius.xxl};
`;

const Emoji = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 8.25rem;
  height: 8.25rem;
  font-size: 3.5rem;
  background-color: ${({ theme }) => theme.colors.accentCircle};
  border-radius: 50%;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const BadgeTag = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  padding: 0.375rem 0.875rem;
  background-color: ${({ theme }) => theme.colors.accentBadge};
  color: ${({ theme }) => theme.colors.accentText};
  border-radius: ${({ theme }) => theme.radius.pill};
`;

const Headline = styled.p`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Keywords = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Skeleton = styled.div`
  height: 14rem;
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
  border-radius: ${({ theme }) => theme.radius.xxl};
`;

/**
 * 「사용자별 맞춤형 서비스 제공」 (MAIN_001-01).
 * 대상 7종은 검토 사이트 기준이며, 수행길 배움마당의 6종과 구분 체계가 다르다.
 */
const TailoredSection = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const { data: targets } = useQuery({
    queryKey: queryKeys.home.tailored,
    queryFn: getTailoredTargets,
  });

  const active = targets?.find((item) => item.key === activeKey) ?? targets?.[0];

  return (
    <S.Section>
      <S.Inner>
        <S.SectionHead>
          <div>
            <S.SectionTitle>사용자별 맞춤형 서비스 제공</S.SectionTitle>
            <S.SectionDesc>대상을 선택하면 추천 프로그램과 콘텐츠를 바로 안내합니다.</S.SectionDesc>
          </div>
          <S.MoreLink to={PATH.PROG.LEARN}>전체 배움마당 →</S.MoreLink>
        </S.SectionHead>

        {targets ? (
          <>
            <TabList role="tablist" aria-label="대상 선택">
              {targets.map((target) => (
                <Tab
                  key={target.key}
                  type="button"
                  role="tab"
                  aria-selected={target.key === active?.key}
                  $active={target.key === active?.key}
                  onClick={() => setActiveKey(target.key)}
                >
                  {target.label}
                </Tab>
              ))}
            </TabList>

            {active && (
              <Card>
                <Emoji aria-hidden>{active.emoji}</Emoji>
                <Body>
                  <BadgeTag>{active.badge}</BadgeTag>
                  <Headline>{active.headline}</Headline>
                  <Keywords>{active.keywords}</Keywords>
                  <Button as={Link} to={active.ctaHref} size="medium">
                    {active.ctaLabel} →
                  </Button>
                </Body>
              </Card>
            )}
          </>
        ) : (
          <Skeleton />
        )}
      </S.Inner>
    </S.Section>
  );
};

export default TailoredSection;
