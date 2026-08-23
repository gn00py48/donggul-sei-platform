import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getContents } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import ContentCard from '@/components/common/ContentCard';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';

/**
 * CLUB_001 · 연등모임 > 동아리 소개 (Figma 77:15196)
 * 배너 「가치확산 동아리」 + 동아리 전환 탭 + 소개 문단 + 최근 활동 카드 6개.
 * Figma 는 전환 탭이 배너 우측에 붙지만 공용 배너를 쓰므로 본문 상단에 둔다.
 */
const CLUBS = [
  {
    key: '멋쟁이사자처럼',
    intro:
      '멋쟁이사자처럼 동국대학교는 비전공자도 참여할 수 있는 웹 서비스 개발 동아리입니다. 기초 프로그래밍 교육부터 팀 프로젝트, 해커톤 출전까지 단계적으로 함께하며, 매년 신입 부원을 모집해 아이디어를 실제 서비스로 구현하는 경험을 제공합니다.',
  },
  {
    key: 'HI-SW 봉사단',
    intro:
      'HI-SW 봉사단은 배운 것을 지역사회에 나누는 교육봉사 동아리입니다. 지역 아동센터와 학교를 찾아가 SW·AI 교실을 열고, 시니어 대상 디지털 배움터도 운영하며 배움이 나눔으로 이어지는 선순환을 만듭니다.',
  },
];

const TabBar = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x8};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Tab = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.heading07};
  position: relative;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x2};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textTertiary)};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  }
`;

const ClubName = styled.h2`
  ${({ theme }) => theme.typography.heading05};
  margin-top: ${({ theme }) => theme.spacing.x10};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Intro = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin: ${({ theme }) => theme.spacing.x5} 0 ${({ theme }) => theme.spacing.x10};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ClubAboutPage = () => {
  const [active, setActive] = useState(CLUBS[0]!.key);
  const club = CLUBS.find((item) => item.key === active) ?? CLUBS[0]!;

  // Figma 는 동아리별 최근 활동을 2행 × 3열(6개)로 보여준다
  const { data } = useQuery({
    queryKey: queryKeys.contents.list('club-activity', { category: active }),
    queryFn: () => getContents('club-activity', { size: 6, category: active }),
  });

  return (
    <PageLayout title="가치확산 동아리" description="동국대학교 SW 가치확산 동아리를 소개합니다.">
      <TabBar role="tablist" aria-label="동아리 선택">
        {CLUBS.map((item) => (
          <Tab
            key={item.key}
            type="button"
            role="tab"
            aria-selected={item.key === active}
            $active={item.key === active}
            onClick={() => setActive(item.key)}
          >
            {item.key}
          </Tab>
        ))}
      </TabBar>

      <ClubName>{club.key}</ClubName>
      <Intro>{club.intro}</Intro>

      <Grid>
        {(data?.items ?? []).map((item) => (
          <li key={item.id}>
            <ContentCard
              to={`${PATH.CLUB.ACTIVITY}/${item.id}`}
              title={item.title}
              category={item.category}
              date={item.date}
              thumbnailUrl={item.thumbnailUrl}
            />
          </li>
        ))}
      </Grid>
    </PageLayout>
  );
};

export default ClubAboutPage;
