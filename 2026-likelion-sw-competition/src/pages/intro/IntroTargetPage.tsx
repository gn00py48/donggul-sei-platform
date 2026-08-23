import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import PageLayout from '@/components/layout/PageLayout';
import { LEARN_TARGETS, LEARN_TARGET_LABEL, PATH, toPath } from '@/routes/paths';
import * as S from './Intro.styled';

/** INTRO_004 · 인연길 > 참여 대상 (배움마당 6종과 동일 구분) */
const TARGET_INFO: Record<string, { keyword: string; desc: string }> = {
  elem: {
    keyword: 'AI 퀴즈',
    desc: '블록코딩과 AI 퀴즈로 SW를 처음 만나는 단계입니다.',
  },
  middle: {
    keyword: 'AI 퀴즈',
    desc: '퀴즈와 실습으로 SW·AI 기초 개념을 익힙니다.',
  },
  high: {
    keyword: 'AI 멘토링 · 포트폴리오',
    desc: '진로와 연결되는 AI 멘토링과 포트폴리오를 지원합니다.',
  },
  univ: {
    keyword: '토론 · 수기 · 첨삭',
    desc: '토론 공간과 취업 수기·이력서 첨삭으로 실전 역량을 키웁니다.',
  },
  teacher: {
    keyword: 'AI 윤리 · 프롬프트',
    desc: 'AI 윤리 교육과 프롬프트 공유로 수업 설계를 돕습니다.',
  },
  parent: {
    keyword: '생활 AI',
    desc: '생활 속 AI 활용과 디지털 이해를 돕는 과정을 제공합니다.',
  },
};

const TargetCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x9};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
`;

const InquiryLink = styled(Link)`
  ${({ theme }) => theme.typography.body01Semibold};
  align-self: flex-start;
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    text-decoration: underline;
  }
`;

const IntroTargetPage = () => (
  <PageLayout title="참여 대상" description="SW·AI 가치확산 사업의 참여 대상을 안내합니다.">
    <S.BlockTitle>초등학생부터 학부모까지, 6개 대상별 맞춤 프로그램</S.BlockTitle>

    <S.CardGrid $columns={3} style={{ rowGap: '1.5rem' }}>
      {LEARN_TARGETS.map((key) => {
        const info = TARGET_INFO[key];
        if (!info) return null;
        return (
          <li key={key}>
            <TargetCard to={toPath(PATH.PROG.LEARN_TARGET, { target: key })}>
              <S.CardIndex>{info.keyword}</S.CardIndex>
              <S.CardTitle>{LEARN_TARGET_LABEL[key]}</S.CardTitle>
              <S.CardDesc>{info.desc}</S.CardDesc>
            </TargetCard>
          </li>
        );
      })}
    </S.CardGrid>

    <S.NoticeBox>
      <S.NoticeTitle>지역사회 · 기관</S.NoticeTitle>
      <S.NoticeDesc>
        6개 대상 외에도 지역 아동센터·학교·기관과 협력하여 SW·AI 교육봉사와 함께 배움을 확대합니다.
        기관 단위 협력은 아래에서 신청할 수 있습니다.
      </S.NoticeDesc>
      <InquiryLink to={PATH.APLY.INQUIRY}>인연신청 &gt; 문의하기 →</InquiryLink>
    </S.NoticeBox>
  </PageLayout>
);

export default IntroTargetPage;
