import { css } from '@emotion/react';

// Figma 디자인시스템 Tokens 기준. palette는 직접 사용하지 말고 colors 의미 토큰만 사용
const palette = {
  blueLight: '#EAF2FF',
  blueLightHover: '#DFEBFF',
  blueLightActive: '#BDD5FF',
  blueNormal: '#2A79FF',
  blueNormalHover: '#266DE6',
  blueNormalActive: '#2261CC',
  blueDark: '#205BBF',
  blueDarkHover: '#194999',
  blueDarkActive: '#133673',
  blueDarker: '#0F2A59',

  black: '#111111',
  gray01: '#505050',
  gray02: '#767676',
  gray03: '#999999',
  white: '#FFFFFF',

  // Figma 스타일명은 semantic/waring
  semanticError: '#D92D20',
  semanticSuccess: '#039855',
  semanticWarning: '#F79009',

  bg01: '#F2F2F2',
  bg02: '#FAFAFA',

  // ── 2026-08 UI 반영분 (홈 맞춤형 서비스 · 화면설계서 패널) ──
  blueSurface: '#F3F7FF', // 정보 패널 배경
  blueTab: '#F1F4F9', // 탭 비선택 배경
  amberSurface: '#FFF8EC', // 맞춤 추천 카드 배경
  amberCircle: '#FFF0D6', // 추천 카드 아이콘 원
  amberBadge: '#FFE9C7', // 배지 배경
  amberText: '#B4690E', // 배지 글자
  line01: '#E3E6EA', // 표/카드 구분선

  // 소셜 로그인 브랜드 색 (Figma 41:25545). 각 사 가이드 고정값이라 의미 토큰으로만 노출한다
  kakaoYellow: '#FEE500',
  kakaoLabel: '#191600',
  naverGreen: '#03C75A',
} as const;

const colors = {
  primary: palette.blueNormal,
  primaryHover: palette.blueNormalHover,
  primaryActive: palette.blueNormalActive,
  primaryLight: palette.blueLightActive,
  primaryBg: palette.blueLight,
  primarySurface: palette.blueSurface,
  primaryDark: palette.blueDark,
  primaryDarker: palette.blueDarker,

  background: palette.bg02,
  backgroundGray: palette.bg01,
  surface: palette.white,
  surfaceMuted: palette.blueTab,

  textPrimary: palette.black,
  textSecondary: palette.gray01,
  textTertiary: palette.gray03,
  textOnPrimary: palette.white,
  textDisabled: palette.gray03,

  border: palette.bg01,
  borderSubtle: palette.line01,
  borderStrong: palette.gray03,

  // 대상 맞춤 추천(홈) 전용
  accentSurface: palette.amberSurface,
  accentCircle: palette.amberCircle,
  accentBadge: palette.amberBadge,
  accentText: palette.amberText,

  // 소셜 로그인 (브랜드 규정색 — 다른 용도로 쓰지 말 것)
  kakao: palette.kakaoYellow,
  kakaoText: palette.kakaoLabel,
  naver: palette.naverGreen,
  naverText: palette.white,

  error: palette.semanticError,
  success: palette.semanticSuccess,
  warning: palette.semanticWarning,
  info: palette.blueNormal,
} as const;

// Figma UI가 Noto Sans 기준으로 그려져 있어 본문 폰트를 Noto Sans KR로 통일
// Heading/01~08, body/01~03 프리셋 이름은 그대로 유지
const typography = {
  heading01: css`
    font-size: 3rem; /* 48px */
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.005em;
  `,
  heading02: css`
    font-size: 2.5rem; /* 40px */
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.005em;
  `,
  heading03: css`
    font-size: 2.25rem; /* 36px */
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.005em;
  `,
  heading04: css`
    font-size: 2rem; /* 32px */
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: -0.005em;
  `,
  heading05: css`
    font-size: 1.75rem; /* 28px */
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: -0.005em;
  `,
  heading06: css`
    font-size: 1.5rem; /* 24px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  heading07: css`
    font-size: 1.25rem; /* 20px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  heading07Regular: css`
    font-size: 1.25rem; /* 20px */
    font-weight: 400;
    line-height: 1.6;
  `,
  heading08: css`
    font-size: 1.125rem; /* 18px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,

  body01Semibold: css`
    font-size: 1rem; /* 16px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  body01Regular: css`
    font-size: 1rem; /* 16px */
    font-weight: 400;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  body02Semibold: css`
    font-size: 0.875rem; /* 14px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  body02Regular: css`
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  body03Semibold: css`
    font-size: 0.75rem; /* 12px */
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
  body03Regular: css`
    font-size: 0.75rem; /* 12px */
    font-weight: 400;
    line-height: 1.6;
    letter-spacing: -0.005em;
  `,
} as const;

/** 4px 배수 스케일. Figma 간격이 대부분 4의 배수라 그대로 매칭된다 */
const spacing = {
  x0: '0',
  x1: '0.25rem', // 4
  x2: '0.5rem', // 8
  x3: '0.75rem', // 12
  x4: '1rem', // 16
  x5: '1.25rem', // 20
  x6: '1.5rem', // 24
  x8: '2rem', // 32
  x9: '2.25rem', // 36
  x10: '2.5rem', // 40
  x12: '3rem', // 48
  x14: '3.5rem', // 56
  x16: '4rem', // 64
  x20: '5rem', // 80
  x24: '6rem', // 96
} as const;

const radius = {
  sm: '0.375rem', // 6
  md: '0.5rem', // 8
  lg: '0.75rem', // 12
  xl: '1rem', // 16
  xxl: '1.25rem', // 20
  pill: '9999px',
} as const;

const shadow = {
  card: '0 1px 2px rgba(17, 17, 17, 0.04), 0 4px 12px rgba(17, 17, 17, 0.04)',
  raised: '0 4px 16px rgba(17, 17, 17, 0.08)',
  dropdown: '0 8px 24px rgba(17, 17, 17, 0.12)',
} as const;

/** 겹침 순서. 새 레이어는 반드시 여기에 등록하고 숫자를 직접 쓰지 않는다 */
const zIndex = {
  base: 0,
  sticky: 100,
  header: 200,
  dropdown: 300,
  overlay: 400,
  modal: 500,
  toast: 600,
} as const;

/** PC(1440) 우선. 모바일 대응 시 이 값만 보고 확장한다 */
const breakpoint = {
  mobile: 480,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
} as const;

const media = {
  mobile: `@media (max-width: ${breakpoint.mobile}px)`,
  tablet: `@media (max-width: ${breakpoint.tablet}px)`,
  laptop: `@media (max-width: ${breakpoint.laptop}px)`,
  desktop: `@media (max-width: ${breakpoint.desktop}px)`,
} as const;

/** 본문 최대 폭 — Figma 1440 캔버스에서 좌우 48px 여백을 뺀 값 */
const layout = {
  contentWidth: '84rem', // 1344px
  contentPadding: '3rem', // 48px
  headerHeight: '5.125rem', // 82px
  bannerHeight: '11.375rem', // 182px
  tabbarHeight: '9.375rem', // 150px
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  radius,
  shadow,
  zIndex,
  breakpoint,
  media,
  layout,
} as const;

export type AppTheme = typeof theme;
