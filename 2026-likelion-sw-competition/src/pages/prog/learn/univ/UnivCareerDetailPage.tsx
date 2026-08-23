/** PROG_002-04b · 수행길 > 배움마당 대학생 취업 수기 상세 (Figma 41:24637) */
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { CAREER_STORIES } from '@/mocks/fixtures/learn-advanced';
import { PATH, toPath } from '@/routes/paths';
import { copyCurrentLink } from '@/utils/prototype';

const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const Author = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};

  strong {
    ${({ theme }) => theme.typography.body02Semibold};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const DateText = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 스펙 요약 한 줄 (Figma 본문 최상단 강조 문장) */
const SpecLine = styled.p`
  ${({ theme }) => theme.typography.heading08};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x10} 0;
`;

const Paragraph = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const LinkLine = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ── 준비 과정 타임라인 (Figma 에 없는 신규 설계 — 수기 내용을 단계로 정리) ── */

const TimelineSection = styled.section`
  padding: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x10};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const TimelineTitle = styled.h3`
  ${({ theme }) => theme.typography.heading07};
  margin-bottom: ${({ theme }) => theme.spacing.x6};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const TimelineList = styled.ol`
  display: flex;
  flex-direction: column;
`;

const TimelineItem = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  padding: 0 0 ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x8};
  border-left: 2px solid ${({ theme }) => theme.colors.primaryLight};

  /* 단계 점 */
  &::before {
    content: '';
    position: absolute;
    top: 0.25rem;
    left: -0.4375rem;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: ${({ theme }) => theme.radius.pill};
    background-color: ${({ theme }) => theme.colors.primary};
  }

  &:last-of-type {
    border-left-color: transparent;
    padding-bottom: 0;
  }
`;

const TimelinePeriod = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const TimelineStep = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const TimelineDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x6} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Stat = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 공감·공유 버튼 — 테두리 알약 모양 (토론 상세와 동일한 결) */
const PillButton = styled.button<{ $active?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderSubtle)};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x8};
`;

const listPath = toPath(PATH.PROG.LEARN_ACTIVITY, { target: 'univ', activity: 'career' });

const UnivCareerDetailPage = () => {
  const { itemId = '' } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);

  const story = CAREER_STORIES.find((item) => item.id === Number(itemId));

  if (!story) {
    return (
      <LearnShell target="univ" activity="career">
        <EmptyState message="수기를 찾을 수 없습니다" hint="삭제되었거나 잘못된 주소입니다." />
        <Actions>
          <Button as={Link} to={listPath} variant="outline" size="medium">
            목록으로
          </Button>
        </Actions>
      </LearnShell>
    );
  }

  return (
    <LearnShell target="univ" activity="career">
      <Head>
        <TitleRow>
          <BackButton type="button" aria-label="뒤로 가기" onClick={() => navigate(-1)}>
            ‹
          </BackButton>
          <Title>{story.title}</Title>
          <Badge tone="neutral">{story.job}</Badge>
        </TitleRow>
        <MetaRow>
          <Author>
            작성자<strong>{story.author}</strong>
          </Author>
          <DateText>{story.date}</DateText>
        </MetaRow>
      </Head>

      <SpecLine>{story.spec}</SpecLine>

      <Body>
        {story.body.map((paragraph) => (
          <Paragraph key={paragraph.slice(0, 24)}>{paragraph}</Paragraph>
        ))}
        {story.link && <LinkLine>{story.link}</LinkLine>}
      </Body>

      <TimelineSection aria-label="준비 과정 타임라인">
        <TimelineTitle>준비 과정 타임라인</TimelineTitle>
        <TimelineList>
          {story.timeline.map((step) => (
            <TimelineItem key={step.title}>
              <TimelinePeriod>{step.period}</TimelinePeriod>
              <TimelineStep>{step.title}</TimelineStep>
              <TimelineDesc>{step.desc}</TimelineDesc>
            </TimelineItem>
          ))}
        </TimelineList>
      </TimelineSection>

      <StatRow>
        <Stat>조회수 {story.views}</Stat>
        <PillButton type="button" $active={liked} onClick={() => setLiked((prev) => !prev)}>
          ♥ 공감 {story.likes + (liked ? 1 : 0)}
        </PillButton>
        <PillButton type="button" onClick={() => void copyCurrentLink('수기 링크')}>
          공유
        </PillButton>
        <Stat>댓글 {story.commentCount}</Stat>
      </StatRow>

      <Actions>
        <Button as={Link} to={listPath} variant="outline" size="large">
          목록
        </Button>
      </Actions>
    </LearnShell>
  );
};

export default UnivCareerDetailPage;
