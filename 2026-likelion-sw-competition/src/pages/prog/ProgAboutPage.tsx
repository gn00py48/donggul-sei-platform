import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import PageLayout from '@/components/layout/PageLayout';
import Thumbnail from '@/components/common/Thumbnail';
import { LEARN_TARGETS, LEARN_TARGET_LABEL, PATH, toPath, type LearnTarget } from '@/routes/paths';
import * as S from '@/pages/intro/Intro.styled';
import { PHOTOS } from '@/constants/images';

/** PROG_001 · 수행길 > 프로그램 소개 */
const FLOW = [
  { index: '01', title: '탐색', desc: '배움마당에서 대상별 학습 콘텐츠와 추천 경로를 확인합니다.' },
  { index: '02', title: '신청', desc: '배움신청에서 참여할 프로그램을 접수합니다.' },
  { index: '03', title: '참여', desc: '배움일정에 따라 교육에 참여하고 활동을 기록합니다.' },
  { index: '04', title: '기록', desc: '수료 내역과 산출물이 마이보리수 포트폴리오에 쌓입니다.' },
];

/** 대상별 대표 과정 카드 문안 (Figma PROG_001). 사진이 생기면 photo 만 지정하면 된다 */
const TARGET_COURSES: Record<
  LearnTarget,
  { course: string; keyword: string; audience: string; photo?: string }
> = {
  elem: {
    course: 'SW 놀이터',
    keyword: '블록 코딩과 AI 퀴즈로 시작하는 첫 SW',
    audience: '초등 4~6학년',
    photo: PHOTOS.class,
  },
  middle: {
    course: 'AI 기초 캠프',
    keyword: '생활 속 데이터로 배우는 AI 기초',
    audience: '중학교 1~3학년',
    photo: PHOTOS.lecture,
  },
  high: {
    course: 'AI 멘토링',
    keyword: '진로 연계 AI 멘토링과 포트폴리오',
    audience: '고등학교 1~3학년',
    photo: PHOTOS.mentoring,
  },
  univ: {
    course: '프로젝트 트랙',
    keyword: '토론·프로젝트 중심 심화 과정',
    audience: '재학생 전체',
    photo: PHOTOS.hackathon,
  },
  teacher: {
    course: 'AI 윤리 연수',
    keyword: '수업에 바로 쓰는 AI 활용과 윤리',
    audience: '초·중·고 교원',
    photo: PHOTOS.mou,
  },
  parent: {
    course: '생활 AI 교실',
    keyword: '일상에서 활용하는 생활밀착형 AI',
    audience: '학부모 및 일반',
    photo: PHOTOS.seminar,
  },
};

/** 사진 + 과정명 + 키워드 + 대상 한 줄로 구성된 카드 (Figma는 테두리 없는 구성) */
const CourseCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  height: 100%;

  /* 컴포넌트 셀렉터는 @emotion/babel-plugin 이 필요해 태그 셀렉터로 처리한다 */
  &:hover img {
    transform: scale(1.02);
  }
`;

const CourseTitle = styled.p`
  ${({ theme }) => theme.typography.heading07};
  margin-top: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CourseKeyword = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const CourseAudience = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const ProgAboutPage = () => (
  <PageLayout
    title="프로그램 소개"
    description="대상별 배움마당과 배움자료·배움일정·배움신청 절차를 안내합니다."
  >
    <S.BlockTitle>대상별 배움마당</S.BlockTitle>
    <S.Paragraph style={{ marginTop: 0 }}>
      수행길은 초등학생부터 학부모까지 6개 대상별로 눈높이에 맞춘 SW·AI 교육을 제공합니다.
      배움마당에서 대상별 프로그램을 확인하고, 배움자료로 예습·복습하며, 배움일정에서 진행 일정을
      확인한 뒤 배움신청으로 참여할 수 있습니다.
    </S.Paragraph>

    <S.CardGrid $columns={3} style={{ marginTop: '2.5rem', rowGap: '2.5rem' }}>
      {LEARN_TARGETS.map((key) => {
        const course = TARGET_COURSES[key];
        return (
          <li key={key}>
            <CourseCard to={toPath(PATH.PROG.LEARN_TARGET, { target: key })}>
              <Thumbnail
                src={course.photo}
                label={LEARN_TARGET_LABEL[key]}
                ratio="16 / 10"
                radius="0.75rem"
              />
              <CourseTitle>
                {LEARN_TARGET_LABEL[key]} · {course.course}
              </CourseTitle>
              <CourseKeyword>{course.keyword}</CourseKeyword>
              <CourseAudience>대상 : {course.audience}</CourseAudience>
            </CourseCard>
          </li>
        );
      })}
    </S.CardGrid>

    <S.Divider />

    <S.BlockTitle>배움에서 기록까지, 네 단계</S.BlockTitle>
    <S.CardGrid $columns={4}>
      {FLOW.map((step) => (
        <li key={step.index}>
          <S.Card>
            <S.CardIndex>{step.index}</S.CardIndex>
            <S.CardTitle>{step.title}</S.CardTitle>
            <S.CardDesc>{step.desc}</S.CardDesc>
          </S.Card>
        </li>
      ))}
    </S.CardGrid>
  </PageLayout>
);

export default ProgAboutPage;
