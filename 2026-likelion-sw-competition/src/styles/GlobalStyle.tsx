import { css, Global, useTheme } from '@emotion/react';

const GlobalStyle = () => {
  const theme = useTheme();

  return (
    <Global
      styles={css`
        /* Figma UI가 Noto Sans 기준이라 본문 폰트를 Noto Sans KR로 통일.
           @font-face 선언과 woff2 파일은 @fontsource-variable/noto-sans-kr 패키지가 제공하며
           main.tsx 에서 import 한다 (셀프호스팅, CDN 의존 없음). */

        *,
        *::before,
        *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          font-size: 16px;
        }

        body {
          font-family:
            'Noto Sans KR Variable',
            'Noto Sans KR',
            -apple-system,
            BlinkMacSystemFont,
            system-ui,
            'Apple SD Gothic Neo',
            'Malgun Gothic',
            sans-serif;
          /* 셸(최대 1440) 바깥 여백. 셸 내부는 RootLayout 이 surface 로 칠한다 */
          /* 히어로가 셸 밖까지 덮을 때 기준이 되는 컨테이너.
             100cqw 는 100vw 와 달리 스크롤바 폭을 제외해 가로 넘침이 생기지 않는다 */
          container-type: inline-size;
          background-color: ${theme.colors.surface};
          color: ${theme.colors.textPrimary};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          word-break: keep-all;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font: inherit;
          color: inherit;
          border: none;
          background: none;
          cursor: pointer;
        }

        ul,
        ol {
          list-style: none;
        }

        input,
        textarea,
        select {
          font: inherit;
          color: inherit;
        }

        img,
        svg {
          display: block;
          max-width: 100%;
        }

        /* 키보드 포커스만 표시 — 마우스 클릭 시 외곽선 노출 방지 */
        :focus-visible {
          outline: 2px solid ${theme.colors.primary};
          outline-offset: 2px;
        }

        /* 본문 바로가기 링크 : 포커스 전까지 숨김 */
        .skip-to-content {
          position: absolute;
          left: -9999px;
          top: 0;
          z-index: ${theme.zIndex.toast};
          padding: ${theme.spacing.x2} ${theme.spacing.x4};
          background-color: ${theme.colors.primary};
          color: ${theme.colors.textOnPrimary};

          &:focus {
            left: 0;
          }
        }
      `}
    />
  );
};

export default GlobalStyle;
