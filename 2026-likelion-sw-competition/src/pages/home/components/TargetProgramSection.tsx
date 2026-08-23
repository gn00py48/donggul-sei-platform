import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Thumbnail from '@/components/common/Thumbnail';
import { PHOTOS } from '@/constants/images';
import {
  LEARN_TARGETS,
  LEARN_TARGET_LABEL,
  LEARN_TARGET_SHORT,
  PATH,
  toPath,
  type LearnTarget,
} from '@/routes/paths';
import { toActivityPath } from '@/constants/learn';
import * as S from '../HomePage.styled';

interface TargetProgram {
  title: string;
  path: string;
  period: string;
  /** 실제 사진이 있는 항목만 지정. 없으면 브랜드 플레이스홀더로 렌더링된다 */
  photo?: string;
  /** 대응하는 배움마당 활동. 지정하면 허브 대신 해당 활동 화면으로 바로 들어간다 */
  activity?: string;
}

/** 대상별 대표 프로그램 (수행길 배움마당 6종 기준) */
const PROGRAMS_BY_TARGET: Record<LearnTarget, TargetProgram[]> = {
  elem: [
    {
      title: '초등 SW 놀이터',
      path: '수행길 · 배움마당',
      period: '2026.06.01~06.15',
      photo: PHOTOS.class,
    },
    {
      title: '반야와 AI 퀴즈 대결',
      path: '수행길 · 배움마당',
      period: '상시 운영',
      activity: 'quiz',
    },
    { title: '남산초등학교 찾아가는 교실', path: 'HI-SW 봉사단', period: '2026.04.02' },
  ],
  middle: [
    {
      title: '중등 AI 기초 캠프',
      path: '수행길 · 배움마당',
      period: '2026.06.08~06.19',
      activity: 'mentor',
      photo: PHOTOS.lecture,
    },
    { title: '블록코딩 심화 워크숍', path: '수행길 · 배움자료', period: '상시 운영' },
    {
      title: '지역 아동센터 SW 교실',
      path: 'HI-SW 봉사단',
      period: '2026.03.18',
      photo: PHOTOS.class,
    },
  ],
  high: [
    {
      title: '고교생 AI 멘토링',
      path: '수행길 · 배움마당',
      period: '2026.07.01~07.12',
      activity: 'mentoring',
      photo: PHOTOS.mentoring,
    },
    {
      title: '진로 포트폴리오 클리닉',
      path: '수행길 · 배움마당',
      period: '상시 운영',
      activity: 'portfolio',
    },
    {
      title: '고등 AI 진로 캠프',
      path: '인연신청 · 참여신청',
      period: '2026.07.05~07.06',
      photo: PHOTOS.seminar,
    },
  ],
  univ: [
    {
      title: '데이터 분석 부트캠프',
      path: '수행길 · 배움마당',
      period: '2026.05.12~07.28',
      photo: PHOTOS.lecture,
    },
    {
      title: '토론 공간 · 팀원 모집',
      path: '수행길 · 배움마당',
      period: '상시 운영',
      activity: 'forum',
      photo: PHOTOS.hackathon,
    },
    {
      title: '이력서 첨삭 클리닉',
      path: '수행길 · 배움마당',
      period: '상시 운영',
      activity: 'resume',
      photo: PHOTOS.mentoring,
    },
  ],
  teacher: [
    {
      title: '교원 AI 윤리 연수',
      path: '수행길 · 배움마당',
      period: '2026.06.22~06.26',
      activity: 'ethics',
      photo: PHOTOS.seminar,
    },
    { title: '프롬프트 공유 라이브러리', path: '공덕나눔 · 배움나눔', period: '상시 운영' },
    {
      title: 'SW 교육원 · 파이썬 사용자 모임 협약',
      path: '결실마당 · 행사 성과',
      period: '2026.04.24',
      photo: PHOTOS.mou,
    },
  ],
  parent: [
    {
      title: '학부모 생활 AI 교실',
      path: '수행길 · 배움마당',
      period: '2026.06.29~07.20',
      activity: 'kiosk',
      photo: PHOTOS.lecture,
    },
    { title: '자녀와 함께하는 디지털 안전', path: '공덕나눔 · 카드뉴스', period: '상시 운영' },
    {
      title: '시니어·학부모 스마트폰 교실',
      path: 'HI-SW 봉사단',
      period: '2026.05.14',
      photo: PHOTOS.class,
    },
  ],
};

const TabList = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

const Tab = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.heading08};
  flex: 1;
  height: 4.25rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid ${({ theme, $active }) => ($active ? 'transparent' : theme.colors.borderSubtle)};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primaryBg : theme.colors.surface};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};

  &:hover {
    border-color: transparent;
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x8};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};

  /* 컴포넌트 셀렉터는 @emotion/babel-plugin 이 필요해 태그 셀렉터로 처리한다 */
  &:hover img {
    transform: scale(1.02);
  }
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Path = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Period = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 홈 > 대상별 프로그램 (초등·중등·고등·대학생·교원·학부모 6종) */
const TargetProgramSection = () => {
  const [target, setTarget] = useState<LearnTarget>('elem');
  const programs = PROGRAMS_BY_TARGET[target];

  return (
    <S.Section $muted>
      <S.Inner>
        <TabList role="tablist" aria-label="대상 선택">
          {LEARN_TARGETS.map((key) => (
            <Tab
              key={key}
              type="button"
              role="tab"
              aria-selected={key === target}
              $active={key === target}
              onClick={() => setTarget(key)}
            >
              {LEARN_TARGET_SHORT[key]}
            </Tab>
          ))}
        </TabList>

        <S.SectionHead>
          <S.SectionTitle>대상별 프로그램</S.SectionTitle>
          <S.MoreLink to={toPath(PATH.PROG.LEARN_TARGET, { target })}>
            {LEARN_TARGET_LABEL[target]} 배움마당 →
          </S.MoreLink>
        </S.SectionHead>

        <Grid>
          {programs.map((program) => (
            <li key={program.title}>
              <Card
                to={
                  program.activity
                    ? toActivityPath(target, program.activity)
                    : toPath(PATH.PROG.LEARN_TARGET, { target })
                }
              >
                <Thumbnail
                  src={program.photo}
                  label={LEARN_TARGET_LABEL[target]}
                  ratio="16 / 10"
                  radius="0.75rem"
                />
                <Title>{program.title}</Title>
                <Path>{program.path}</Path>
                <Period>{program.period}</Period>
              </Card>
            </li>
          ))}
        </Grid>
      </S.Inner>
    </S.Section>
  );
};

export default TargetProgramSection;
