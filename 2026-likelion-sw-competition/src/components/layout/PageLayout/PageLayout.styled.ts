import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { transientProps } from '@/styles/transientProps';

export const Banner = styled.div`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x12} 0;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const BannerInner = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.x6};
`;

/** 상세 화면 배너 : 뒤로가기 화살표 + 제목을 한 줄에 놓는다 (Figma 상세 화면 규칙) */
export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

export const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 1.75rem;
  line-height: 1;
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.colors.textPrimary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Title = styled.h1`
  ${({ theme }) => theme.typography.heading02};
  color: ${({ theme }) => theme.colors.textPrimary};

  ${({ theme }) => theme.media.tablet} {
    ${({ theme }) => theme.typography.heading04};
  }
`;

export const Description = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x3};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 배너 안 보조 정보 줄 (Figma 상세 화면의 작성자 · 등록일) */
export const BannerMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

export const TabBar = styled.nav`
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  /* 탭이 많은 메뉴는 좁은 화면에서 가로 스크롤로 전환한다 */
  ${({ theme }) => theme.media.tablet} {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const TabList = styled.ul`
  display: flex;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    padding: 0 ${({ theme }) => theme.spacing.x4};
  }
`;

export const TabItem = styled.li`
  flex: 1;

  ${({ theme }) => theme.media.tablet} {
    flex: 0 0 auto;
  }
`;

export const TabLink = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 4.5rem;
  padding: 0 ${({ theme }) => theme.spacing.x4};
  white-space: nowrap;
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  text-align: center;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  /* 선택 탭 표시 : 하단 점 (Figma 탭바 규칙) */
  &::after {
    content: '';
    position: absolute;
    bottom: 0.875rem;
    left: 50%;
    transform: translateX(-50%);
    width: 0.25rem;
    height: 0.25rem;
    border-radius: 50%;
    background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  }
`;

export const Content = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.x12} ${({ theme }) => theme.spacing.x6}
    ${({ theme }) => theme.spacing.x24};

  ${({ theme }) => theme.media.tablet} {
    padding: ${({ theme }) => theme.spacing.x8} ${({ theme }) => theme.spacing.x4}
      ${({ theme }) => theme.spacing.x16};
  }
`;
