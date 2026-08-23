import { Link, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import PageLayout from '@/components/layout/PageLayout';
import Thumbnail from '@/components/common/Thumbnail';
import { PHOTOS } from '@/constants/images';
import { PATH } from '@/routes/paths';

/** INTRO_003b · 인연길 > 주요 활동 상세 (대표 사진 + 개요 불릿) */
const DETAILS: Record<
  string,
  { title: string; date: string; body: string; photo?: string }
> = {
  '1': {
    title: 'AI 멘토링',
    date: '2026.05.18',
    body: `AI 멘토링 활동의 개요: AI가 개인 맞춤형 학습과 상담을 제공하는 디지털 멘토링 프로그램이다.
운영방식: AI가 사용자의 질문, 학습 수준, 관심사 등을 분석하여 실시간 피드백과 맞춤형 가이드를 제공한다.
일정: 사용자가 원하는 시간에 24시간 자유롭게 AI 멘토와 상호작용하며 활동한다.
대상: 학습, 진로, 자기계발 등에 도움이 필요한 학생 및 일반인을 대상으로 한다.
기대효과: 개인별 맞춤 학습 지원을 통해 자기주도 학습 능력과 문제 해결 역량을 향상시킬 수 있다.`,
    photo: PHOTOS.mentoring,
  },
  '2': {
    title: '해커톤',
    date: '2026.03.16',
    body: `해커톤 활동의 개요: 전공 유무와 상관없이 팀을 이루어 제한 시간 안에 아이디어를 구현하는 집중형 프로그램이다.
운영방식: 팀 빌딩 → 아이디어 기획 → 개발 → 발표·심사 순서로 진행하며, 멘토가 각 팀을 지원한다.
일정: 연 2회(상·하반기) 1박 2일 일정으로 운영한다.
대상: 재학생 및 지역 청년 누구나 참여할 수 있다.
기대효과: 협업 경험과 실전 개발 역량을 함께 기르고, 우수 산출물은 결실마당에 성과로 기록된다.`,
    photo: PHOTOS.hackathon,
  },
  '3': {
    title: '교육',
    date: '2026.02.10',
    body: `교육 활동의 개요: 공개 SW 교육 프로그램을 통해 대상별 수준에 맞는 학습 기회를 제공한다.
운영방식: 초등부터 학부모까지 6개 대상별로 과정을 나누어 운영하며, 온·오프라인을 병행한다.
일정: 학기 중 상시 운영하며, 방학 중에는 집중 캠프를 추가로 개설한다.
대상: 초등학생·중학생·고등학생·대학생·교원·학부모.
기대효과: SW·AI 기초 역량을 넓히고, 배움이 지역사회 나눔으로 이어지는 선순환을 만든다.`,
    photo: PHOTOS.class,
  },
};

/** 사진 아래 제목·작성일 줄 (Figma는 제목 왼쪽 · 날짜 오른쪽) */
const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-top: ${({ theme }) => theme.spacing.x10};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Date = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Bullets = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x8};
  padding-left: ${({ theme }) => theme.spacing.x5};
  list-style: disc;
`;

const BulletItem = styled.li`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const IntroActivityDetailPage = () => {
  const { activityId = '' } = useParams();
  const detail = DETAILS[activityId];

  return (
    <PageLayout title={detail?.title ?? '주요 활동'} showTabBar={false} backTo={PATH.INTRO.ACTIVITIES}>
      {detail ? (
        <>
          <Thumbnail src={detail.photo} label={detail.title} ratio="16 / 7" radius="1rem" />
          <Header>
            <Title>{detail.title}</Title>
            <Date>{detail.date}</Date>
          </Header>
          <Bullets>
            {detail.body.split('\n').map((line) => (
              <BulletItem key={line}>{line}</BulletItem>
            ))}
          </Bullets>
        </>
      ) : (
        <EmptyState message="활동을 찾을 수 없습니다" hint="목록에서 다시 선택해 주세요." />
      )}

      <Footer>
        <Button as={Link} to={PATH.INTRO.ACTIVITIES} variant="outline" size="large">
          목록으로
        </Button>
      </Footer>
    </PageLayout>
  );
};

export default IntroActivityDetailPage;
