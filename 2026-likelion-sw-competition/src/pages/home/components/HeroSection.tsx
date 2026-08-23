import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getOngoingPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import { HERO_SLIDES } from '@/constants/images';
import { PATH } from '@/routes/paths';

/**
 * MAIN_001 상단 : 메인 비주얼 + 지금, 연화마당에서 함께해요
 *
 * 배경(그라디언트·격자·물결)은 CSS 로 그리고, 우측 장식(연꽃·꽃가지·캠퍼스)만
 * 시안에서 잘라낸 이미지를 얹는다. 카피도 실제 텍스트라 화면 폭에 상관없이
 * 잘리거나 어긋나지 않는다 — 시안 좌표는 1440 기준이며 그보다 넓으면 배경이 늘어난다.
 */

/** Figma 1 · 메인 비주얼 (1440 × 1070) */
const Wrapper = styled.section`
  position: relative;
  /* 셸(최대 1440) 밖으로 나가 화면 전체를 덮는다.
     기준은 body 의 컨테이너 폭(cqw) — 100vw 는 스크롤바를 포함해 가로 넘침을 만든다 */
  width: 100cqw;
  margin-left: calc(50% - 50cqw);
  height: 66.875rem; /* 1070px */
  background: linear-gradient(96deg, #295dc9 0%, #2a62d8 52%, #2c69ec 100%);
  overflow: hidden;

  /* 시안 폭보다 좁아지면 전체를 비율대로 줄인다 */
  @media (max-width: 1440px) {
    height: auto;
    aspect-ratio: 1440 / 1070;
  }

  ${({ theme }) => theme.media.laptop} {
    aspect-ratio: auto;
    height: auto;
    padding-bottom: ${({ theme }) => theme.spacing.x12};
  }
`;

/** 시안의 옅은 격자 (1440 기준 120px 간격) */
const Grid = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(to right, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 120px),
    repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 120px);
`;

/**
 * 우측 장식 누끼.
 * 시안(1440×1070) 좌표를 비율로 환산해 배치하되, 1440 보다 넓어지면
 * 배경만 늘어나고 장식은 시안 크기를 유지하도록 px 로 상한을 둔다.
 */
const Art = styled.img<{ $active: boolean; $width: number; $top: number }>`
  position: absolute;
  top: ${({ $top }) => ($top / 1070) * 100}%;
  right: 0;
  width: ${({ $width }) => `min(${(($width / 1440) * 100).toFixed(2)}%, ${$width / 16}rem)`};
  height: auto;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.6s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/** 하단 물결 2겹 (밝은 파랑 위, 연한 하늘 아래) */
const Wave = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
`;

const Canvas = styled.div`
  position: relative;
  width: 100%;
  max-width: 90rem; /* 1440px */
  height: 100%;
  margin: 0 auto;

  ${({ theme }) => theme.media.laptop} {
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.x12};
    padding-top: ${({ theme }) => theme.spacing.x16};
  }
`;

/**
 * Figma Frame 33398 : x=88, y=280
 * 세 벌을 같은 자리에 겹쳐 두고 장식 이미지와 같은 속도로 함께 페이드시킨다.
 * (카피만 즉시 바뀌면 전환 중 다른 슬라이드의 장식 위에 얹혀 어긋나 보인다)
 */
const Copy = styled.div<{ $active: boolean }>`
  position: absolute;
  top: 26.2%; /* 시안 y=280 */
  left: 6.1%; /* 시안 x=88 */
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.6s ease;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  ${({ theme }) => theme.media.laptop} {
    position: ${({ $active }) => ($active ? 'static' : 'absolute')};
    display: ${({ $active }) => ($active ? 'flex' : 'none')};
    padding: 0 ${({ theme }) => theme.spacing.x6};
  }
`;

const LogoMark = styled.img`
  width: 19rem; /* 304px */
  height: auto;

  ${({ theme }) => theme.media.tablet} {
    width: 13rem;
  }
`;

const Headline = styled.p<{ $bold: boolean }>`
  font-size: 3rem; /* 48px */
  font-weight: ${({ $bold }) => ($bold ? 600 : 200)};
  line-height: 1.28;
  letter-spacing: -0.005em;
  color: ${({ theme }) => theme.colors.textOnPrimary};
  white-space: pre-line;

  ${({ theme }) => theme.media.tablet} {
    font-size: 2rem;
  }
`;

const SrOnly = styled.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

const Indicators = styled.div`
  position: absolute;
  top: 54%; /* 시안 y=576 — 카피 줄 수와 무관하게 고정한다 */
  left: 6.1%; /* 시안 x=88 */
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};

  ${({ theme }) => theme.media.laptop} {
    position: static;
    padding: 0 ${({ theme }) => theme.spacing.x6};
  }
`;

const Dot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '1.5rem' : '0.5rem')};
  height: 0.5rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ $active }) => ($active ? '#ffffff' : 'rgba(255, 255, 255, 0.45)')};
  transition: width 0.2s ease;
`;

/** Figma 지금 함께해요 : x=48, y=685, 1344 × 329 */
const Panel = styled.div`
  position: absolute;
  top: 64%; /* 시안 y=685 */
  left: ${({ theme }) => theme.spacing.x6};
  right: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x8} ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.xxl};
  box-shadow: ${({ theme }) => theme.shadow.card};

  ${({ theme }) => theme.media.laptop} {
    position: static;
    margin: 0 ${({ theme }) => theme.spacing.x6};
    padding: ${({ theme }) => theme.spacing.x6};
  }
`;

const PanelHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-bottom: ${({ theme }) => theme.spacing.x5};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.x2};
  }
`;

const PanelTitle = styled.h2`
  font-size: 1.875rem; /* 30px */
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.textPrimary};

  ${({ theme }) => theme.media.tablet} {
    font-size: 1.375rem;
  }
`;

const PanelMore = styled(Link)`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    text-decoration: underline;
  }
`;

const Row = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  height: 4.375rem; /* 70px */
  padding: 0 ${({ theme }) => theme.spacing.x2};
  border-radius: ${({ theme }) => theme.radius.md};

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const StatusChip = styled.span<{ $ongoing: boolean }>`
  ${({ theme }) => theme.typography.body03Semibold};
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 1.75rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme, $ongoing }) =>
    $ongoing ? theme.colors.primaryBg : theme.colors.primary};
  color: ${({ theme, $ongoing }) =>
    $ongoing ? theme.colors.primaryDark : theme.colors.textOnPrimary};
`;

const RowTitle = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RowPeriod = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Empty = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x12} 0;
  color: ${({ theme }) => theme.colors.textTertiary};
  text-align: center;
`;

/** 시안에서 추출한 물결 경로 (viewBox 1440×1070). 밝은 파랑은 46px 위로 평행 이동 */
const WAVE_PALE =
  'M0,740 C150,714 300,698 432,698 C560,698 665,722 806,757 C900,777 1000,786 1094,784 C1200,782 1310,758 1440,718 L1440,1070 L0,1070 Z';
const WAVE_LIGHT =
  'M0,694 C150,668 300,652 432,652 C560,652 665,676 806,711 C900,731 1000,740 1094,738 C1200,736 1310,712 1440,672 L1440,1070 L0,1070 Z';

const HeroSection = () => {
  const [slide, setSlide] = useState(0);
  const { data: programs } = useQuery({
    queryKey: queryKeys.home.ongoing,
    queryFn: getOngoingPrograms,
  });

  // slide 를 의존성에 두어 사용자가 점을 누르면 자동 순환 타이머가 처음부터 다시 돈다
  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((prev) => (prev + 1) % HERO_SLIDES.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [slide]);

  const current = HERO_SLIDES[slide] ?? HERO_SLIDES[0];

  return (
    <Wrapper>
      <Grid aria-hidden />

      {HERO_SLIDES.map((item, index) => (
        <Art
          key={item.art}
          src={item.art}
          alt=""
          aria-hidden
          $active={index === slide}
          $width={item.artWidth}
          $top={item.artTop}
        />
      ))}

      <Wave viewBox="0 0 1440 1070" preserveAspectRatio="none" aria-hidden>
        <path d={WAVE_LIGHT} fill="#3D7DFF" />
        <path d={WAVE_PALE} fill="#DFEBFF" />
      </Wave>

      <Canvas>
        <SrOnly>{current.alt}</SrOnly>

        {HERO_SLIDES.map((item, index) => (
          <Copy key={item.art} $active={index === slide} aria-hidden={index !== slide}>
            {item.logo && <LogoMark src={item.logo} alt="" aria-hidden />}
            {item.lines.map((line) => (
              <Headline key={line.text} $bold={Boolean(line.bold)}>
                {line.text}
              </Headline>
            ))}
          </Copy>
        ))}

        <Indicators role="tablist" aria-label="메인 비주얼 전환">
          {HERO_SLIDES.map((item, index) => (
            <Dot
              key={item.art}
              type="button"
              role="tab"
              aria-selected={index === slide}
              aria-label={item.alt}
              $active={index === slide}
              onClick={() => setSlide(index)}
            />
          ))}
        </Indicators>

        <Panel>
          <PanelHead>
            <PanelTitle>지금, 연화마당에서 함께해요</PanelTitle>
            <PanelMore to={PATH.APLY.PROGRAM}>전체 프로그램 보기 &nbsp;→</PanelMore>
          </PanelHead>

          {programs && programs.length > 0 ? (
            programs.map((program) => (
              <Row key={program.id} to={program.href}>
                <StatusChip $ongoing={program.status === '진행중'}>{program.status}</StatusChip>
                <RowTitle>{program.title}</RowTitle>
                <RowPeriod>{program.period}</RowPeriod>
              </Row>
            ))
          ) : (
            <Empty>현재 모집중인 프로그램이 없습니다</Empty>
          )}
        </Panel>
      </Canvas>
    </Wrapper>
  );
};

export default HeroSection;
