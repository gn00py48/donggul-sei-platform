import { MAIN_MENUS, SITE_INFO } from '@/constants/menu';
import HeroSection from './components/HeroSection';
import NewsSection from './components/NewsSection';
import ProgramSection from './components/ProgramSection';
import StorySection from './components/StorySection';
import TailoredSection from './components/TailoredSection';
import TargetProgramSection from './components/TargetProgramSection';
import * as S from './HomePage.styled';

/** 홈 > 연화마당 소개 (3Depth : 플랫폼 소개 · 핵심 가치 · 주요 사업 소개) */
const ABOUT_CARDS = [
  {
    label: '플랫폼 소개',
    title: SITE_INFO.name,
    desc: '동국대학교 SW·AI 가치확산 플랫폼입니다. 프로그램과 콘텐츠, 성과를 한곳에서 연결합니다.',
  },
  {
    label: '핵심 가치',
    title: '가치 확산 · 함께 성장 · 성과 기록',
    desc: '배움이 나눔으로 이어지고, 활동이 기록으로 남는 선순환을 만듭니다.',
  },
  {
    label: '주요 사업 소개',
    title: '대상별 SW·AI 교육',
    desc: '초등부터 학부모까지 6개 대상 교육과 동아리 운영, 지역·기관 연계 사업을 추진합니다.',
  },
];

/** 홈 > 핵심 서비스 (1Depth 4개 바로가기) */
const CORE_SERVICES = [
  {
    key: 'intro',
    desc: '가치확산 소개와 추진 방향, 주요 활동·참여 대상, 조직·오시는 길을 안내합니다.',
  },
  { key: 'prog', desc: '대상별 배움마당과 배움자료·배움일정·배움신청을 제공합니다.' },
  { key: 'cont', desc: '배움나눔·함께 배움과 행사스케치·숏폼·카드뉴스·자료실을 나눕니다.' },
  { key: 'rslt', desc: '행사 성과와 성과갤러리·우수사례·성과 자료집을 전시합니다.' },
];

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TailoredSection />

      <S.Section $muted>
        <S.Inner>
          <S.SectionHead>
            <S.SectionTitle>연화마당 소개</S.SectionTitle>
          </S.SectionHead>
          <S.CardGrid $columns={3}>
            {ABOUT_CARDS.map((card) => (
              <li key={card.label}>
                <S.InfoCard>
                  <S.InfoLabel>{card.label}</S.InfoLabel>
                  <S.InfoTitle>{card.title}</S.InfoTitle>
                  <S.InfoDesc>{card.desc}</S.InfoDesc>
                </S.InfoCard>
              </li>
            ))}
          </S.CardGrid>
        </S.Inner>
      </S.Section>

      <S.Section>
        <S.Inner>
          <S.SectionHead>
            <S.SectionTitle>핵심 서비스</S.SectionTitle>
          </S.SectionHead>
          <S.CardGrid $columns={4}>
            {CORE_SERVICES.map((service) => {
              const menu = MAIN_MENUS.find((item) => item.key === service.key);
              if (!menu) return null;
              return (
                <li key={service.key}>
                  <S.InfoCardLink to={menu.path}>
                    <S.InfoTitle>{menu.label}</S.InfoTitle>
                    <S.InfoDesc>{service.desc}</S.InfoDesc>
                  </S.InfoCardLink>
                </li>
              );
            })}
          </S.CardGrid>
        </S.Inner>
      </S.Section>

      <ProgramSection />
      <TargetProgramSection />
      <StorySection />
      <NewsSection />
    </>
  );
};

export default HomePage;
