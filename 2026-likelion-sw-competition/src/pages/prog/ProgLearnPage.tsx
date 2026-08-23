import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import ContentCard from '@/components/common/ContentCard';
import EmptyState from '@/components/common/EmptyState';
import SearchBar from '@/components/common/SearchBar';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { LEARN_ACTIVITIES, toActivityPath, toTargetPath } from '@/constants/learn';
import { HUB_DDAYS, HUB_GALLERY, HUB_LECTURES, HUB_SHORTFORMS } from '@/mocks/fixtures/learn-basic';
import { LEARN_TARGETS, LEARN_TARGET_LABEL, PATH, type LearnTarget } from '@/routes/paths';

/**
 * PROG_002-01~03 · 수행길 > 배움마당 대상 허브 (초등 41:26049 · 중등 111:20268 · 고등 41:26304).
 *
 * Figma 허브 구성 「검색바 → 히어로 배너(D-day 카드) → 대상 활동 카드 → 특강 일정 칩
 * → SW 숏폼 영상 → 활동 갤러리」 순서를 그대로 따른다.
 * 대상별 활동 목록은 LEARN_ACTIVITIES 레지스트리 하나만 읽는다.
 */

const isLearnTarget = (value: string): value is LearnTarget =>
  (LEARN_TARGETS as readonly string[]).includes(value);

/* ── 히어로 배너 + D-day 카드 ─────────────────────────────────────────── */

const Hero = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x10};
  margin-top: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x12} ${({ theme }) => theme.spacing.x10};
  border-radius: ${({ theme }) => theme.radius.xxl};
  background:
    radial-gradient(120% 140% at 100% 0%, rgba(255, 255, 255, 0.18) 0%, transparent 55%),
    linear-gradient(
      135deg,
      ${({ theme }) => theme.colors.primaryDark} 0%,
      ${({ theme }) => theme.colors.primary} 100%
    );
`;

const HeroText = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.textOnPrimary};
`;

const HeroTitle = styled.h2`
  ${({ theme }) => theme.typography.heading04};
`;

const HeroDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x3};
  opacity: 0.9;
  white-space: pre-line;
`;

const DdayList = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x5};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const DdayCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.card};
`;

const DdayLabel = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.error};
`;

const DdayPeriod = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const DdayTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/* ── 대상 활동 카드 ───────────────────────────────────────────────────── */

const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: ${({ theme }) => theme.spacing.x14} 0 ${({ theme }) => theme.spacing.x6};
  padding-bottom: ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SectionMore = styled(Link)`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const ActivityGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x5};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ActivityCard = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow.raised};
  }
`;

const ActivityIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: ${({ theme }) => theme.radius.lg};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};
`;

const ActivityBody = styled.span`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
`;

const ActivityLabel = styled.span`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ActivityDesc = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ActivityArrow = styled.span`
  ${({ theme }) => theme.typography.heading07};
  margin-left: auto;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/* ── 특강 일정 칩 ─────────────────────────────────────────────────────── */

const LectureRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  flex-wrap: wrap;
  margin-top: ${({ theme }) => theme.spacing.x14};
`;

const LectureChip = styled(Link)`
  ${({ theme }) => theme.typography.body01Semibold};
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  flex: 1 1 20rem;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.colors.textPrimary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const LectureMore = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

/* ── 콘텐츠 카드 그리드 ───────────────────────────────────────────────── */

const CardGrid = styled.ul<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/** 확성기 아이콘 (특강 일정 칩) */
const MegaphoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M3 10v4a1 1 0 0 0 1 1h2l4 4a1 1 0 0 0 1.7-.7V5.7A1 1 0 0 0 10 5L6 9H4a1 1 0 0 0-1 1Z"
      fill="currentColor"
    />
    <path
      d="M15 9c.83.9 .83 5.1 0 6M18 6.5c2 2.5 2 8.5 0 11"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/** 문서+체크 아이콘 (활동 카드) */
const ActivityDocIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path d="M9 9h4M9 13h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="m9.5 17.5 1.5 1.5 3-3"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProgLearnPage = () => {
  const { target = 'elem' } = useParams();
  const [keyword, setKeyword] = useState('');

  if (!isLearnTarget(target)) return <Navigate to={toTargetPath('elem')} replace />;

  // 검색어는 하단 콘텐츠(숏폼·갤러리) 제목 필터로 동작한다
  const matches = (title: string) => !keyword || title.includes(keyword);
  const shortforms = HUB_SHORTFORMS.filter((item) => matches(item.title));
  const gallery = HUB_GALLERY.filter((item) => matches(item.title));

  return (
    <LearnShell target={target}>
      <SearchBar onSearch={setKeyword} />

      <Hero>
        <HeroText>
          <HeroTitle>동국대학교 SW교육원</HeroTitle>
          <HeroDesc>
            {
              '4차산업혁명시대의 초연결·초지능·융복합하는 사회변화에 빠르게 대응하는\n창조적혁신 인재를 양성합니다.'
            }
          </HeroDesc>
        </HeroText>
        <DdayList>
          {HUB_DDAYS.map((item) => (
            <li key={item.id}>
              <DdayCard>
                <DdayLabel>D-{item.dday}</DdayLabel>
                <DdayPeriod>{item.period}</DdayPeriod>
                <DdayTitle>{item.title}</DdayTitle>
              </DdayCard>
            </li>
          ))}
        </DdayList>
      </Hero>

      <SectionHead>
        <SectionTitle>{LEARN_TARGET_LABEL[target]} 활동</SectionTitle>
      </SectionHead>
      <ActivityGrid>
        {LEARN_ACTIVITIES[target].map((item) => (
          <li key={item.key}>
            <ActivityCard to={toActivityPath(target, item.key)}>
              <ActivityIcon>
                <ActivityDocIcon />
              </ActivityIcon>
              <ActivityBody>
                <ActivityLabel>{item.label}</ActivityLabel>
                <ActivityDesc>{item.desc}</ActivityDesc>
              </ActivityBody>
              <ActivityArrow aria-hidden>›</ActivityArrow>
            </ActivityCard>
          </li>
        ))}
      </ActivityGrid>

      <LectureRow>
        {HUB_LECTURES.map((lecture) => (
          <LectureChip key={lecture.id} to={PATH.PROG.SCHEDULE}>
            <MegaphoneIcon />
            {lecture.label}
          </LectureChip>
        ))}
        <LectureMore to={PATH.PROG.SCHEDULE} aria-label="특강 일정 더 보기">
          +
        </LectureMore>
      </LectureRow>

      <SectionHead>
        <SectionTitle>SW 숏폼 영상</SectionTitle>
        <SectionMore to={PATH.CONT.SHORTFORM} aria-label="SW 숏폼 영상 더 보기">
          ›
        </SectionMore>
      </SectionHead>
      {shortforms.length > 0 ? (
        <CardGrid $columns={3}>
          {shortforms.map((item) => (
            <li key={item.id}>
              <ContentCard
                to={PATH.CONT.SHORTFORM}
                title={item.title}
                category="숏폼"
                author={item.author}
                date={item.date}
                thumbnailUrl={item.thumbnailUrl}
              />
            </li>
          ))}
        </CardGrid>
      ) : (
        <EmptyState message="검색 결과가 없습니다" hint="다른 검색어로 다시 찾아보세요." />
      )}

      <SectionHead>
        <SectionTitle>활동 갤러리</SectionTitle>
        <SectionMore to={PATH.CLUB.GALLERY} aria-label="활동 갤러리 더 보기">
          ›
        </SectionMore>
      </SectionHead>
      {gallery.length > 0 ? (
        <CardGrid $columns={2}>
          {gallery.map((item) => (
            <li key={item.id}>
              <ContentCard
                to={PATH.CLUB.GALLERY}
                title={item.title}
                category="갤러리"
                author={item.author}
                date={item.date}
                thumbnailUrl={item.thumbnailUrl}
              />
            </li>
          ))}
        </CardGrid>
      ) : (
        <EmptyState message="검색 결과가 없습니다" hint="다른 검색어로 다시 찾아보세요." />
      )}
    </LearnShell>
  );
};

export default ProgLearnPage;
