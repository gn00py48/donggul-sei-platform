import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import ContentCard from '@/components/common/ContentCard';
import PageLayout from '@/components/layout/PageLayout';
import Thumbnail from '@/components/common/Thumbnail';
import { PHOTOS } from '@/constants/images';
import { PATH, toPath } from '@/routes/paths';
import * as S from './Intro.styled';

/** INTRO_003 · 인연길 > 주요 활동 (사진과 번호가 좌우로 교차하는 지그재그 구성) */
const ACTIVITIES = [
  {
    id: 1,
    index: '01',
    title: 'AI 멘토링',
    desc: 'SW교육원은 AI 멘토링을 통해\n다양한 학생들의 멘토가 되어줍니다.',
    /** 실제 사진이 있는 항목만 지정. 없으면 브랜드 플레이스홀더로 렌더링된다 */
    photo: PHOTOS.mentoring as string | undefined,
  },
  {
    id: 2,
    index: '02',
    title: '해커톤',
    desc: 'SW교육원은 전공 유무와 상관없이\n학생들이 다양한 해커톤에 참여할 수 있도록 지원합니다.',
    photo: PHOTOS.hackathon,
  },
  {
    id: 3,
    index: '03',
    title: '교육',
    desc: 'SW교육원은 공개 SW 교육 프로그램을 통해\n학생들의 성장을 지원합니다.',
    photo: PHOTOS.class,
  },
];

/** 하단 「가치확산 활동들」 */
const RECENT = [
  {
    title: '제 1회 HI-SW 역량 강화 오픈 세미나',
    category: 'HI-SW 봉사 동아리',
    date: '2026.05.22',
    to: `${PATH.CLUB.ACTIVITY}/1`,
    thumbnail: PHOTOS.seminar,
  },
  {
    title: 'SW교육원 · 파이썬 사용자 모임 업무협약',
    category: '결실마당 · 행사 성과',
    date: '2026.04.24',
    to: `${PATH.RSLT.EVENT}/1`,
    thumbnail: PHOTOS.mou,
  },
  {
    title: '2026 상반기 AI 해커톤',
    category: '수행길 · 배움마당',
    date: '2026.03.16',
    to: `${PATH.CONT.KNOWLEDGE}/3`,
    thumbnail: PHOTOS.hackathon,
  },
];

const ActivityList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x16};
`;

/** 짝수 번째 활동은 사진을 오른쪽으로 보낸다 (Figma 지그재그) */
const ActivityRow = styled.li<{ $reverse: boolean }>`
  display: flex;
  flex-direction: ${({ $reverse }) => ($reverse ? 'row-reverse' : 'row')};
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x12};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: column;
    align-items: stretch;
    gap: ${({ theme }) => theme.spacing.x6};
  }
`;

const ActivityMedia = styled.div`
  flex: 1;
  min-width: 0;
`;

const ActivityBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const ActivityIndex = styled.span`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.primary};
`;

const ActivityTitle = styled.h3`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ActivityDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const MoreLink = styled(Link)`
  ${({ theme }) => theme.typography.body01Semibold};
  margin-top: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    text-decoration: underline;
  }
`;

const IntroActivitiesPage = () => (
  <PageLayout title="주요 활동" description="SW·AI 가치확산을 이끄는 대표 활동을 소개합니다.">
    <ActivityList>
      {ACTIVITIES.map((activity, order) => (
        <ActivityRow key={activity.id} $reverse={order % 2 === 1}>
          <ActivityMedia>
            <Thumbnail
              src={activity.photo}
              label={activity.title}
              ratio="4 / 3"
              radius="0.75rem"
            />
          </ActivityMedia>
          <ActivityBody>
            <ActivityIndex>{activity.index}</ActivityIndex>
            <ActivityTitle>{activity.title}</ActivityTitle>
            <ActivityDesc>{activity.desc}</ActivityDesc>
            <MoreLink to={toPath(PATH.INTRO.ACTIVITY_DETAIL, { activityId: activity.id })}>
              자세히 보기 →
            </MoreLink>
          </ActivityBody>
        </ActivityRow>
      ))}
    </ActivityList>

    <S.Divider />

    <S.BlockTitle>가치확산 활동들</S.BlockTitle>
    <S.CardGrid $columns={3}>
      {RECENT.map((item) => (
        <li key={item.title}>
          <ContentCard
            to={item.to}
            title={item.title}
            category={item.category}
            date={item.date}
            thumbnailUrl={item.thumbnail}
          />
        </li>
      ))}
    </S.CardGrid>
  </PageLayout>
);

export default IntroActivitiesPage;
