import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { findMainMenu, findSubMenuIndex, type SubMenu } from '@/constants/menu';
import * as S from './PageLayout.styled';

interface PageLayoutProps {
  /** 배너 제목 (보통 2Depth 메뉴명) */
  title: string;
  /** 배너 설명 한 줄 */
  description?: string;
  /** false면 2Depth 탭바를 숨긴다 (상세·작성 화면 등) */
  showTabBar?: boolean;
  /**
   * GNB 에 없는 영역(운영관리 등)에서 쓰는 커스텀 탭.
   * 지정하면 메뉴 기반 자동 탭바 대신 이 목록을 사용한다.
   */
  tabs?: SubMenu[];
  /** 커스텀 탭에서 현재 선택된 인덱스 */
  activeTabIndex?: number;
  /** 지정하면 배너 제목 왼쪽에 뒤로가기 화살표를 붙인다 (상세 화면용) */
  backTo?: string;
  /** 배너 안 제목 아래에 놓을 보조 정보 (상세 화면의 작성자·등록일 줄) */
  meta?: ReactNode;
  children: ReactNode;
}

/**
 * 배너 + 2Depth 탭바 + 본문 컨테이너를 한 번에 붙여주는 페이지 셸.
 * 탭바는 현재 URL로 1Depth 메뉴를 찾아 자동 구성하므로 페이지마다 따로 넘길 필요가 없다.
 */
const PageLayout = ({
  title,
  description,
  showTabBar = true,
  tabs,
  activeTabIndex,
  backTo,
  meta,
  children,
}: PageLayoutProps) => {
  const { pathname } = useLocation();
  const menu = findMainMenu(pathname);

  const tabItems = tabs ?? menu?.children ?? [];
  const activeIndex = tabs ? (activeTabIndex ?? 0) : menu ? findSubMenuIndex(menu, pathname) : -1;

  return (
    <>
      <S.Banner>
        <S.BannerInner>
          <S.TitleRow>
            {backTo && (
              <S.BackLink to={backTo} aria-label="이전 목록으로">
                <span aria-hidden>‹</span>
              </S.BackLink>
            )}
            <S.Title>{title}</S.Title>
          </S.TitleRow>
          {description && <S.Description>{description}</S.Description>}
          {meta && <S.BannerMeta>{meta}</S.BannerMeta>}
        </S.BannerInner>
      </S.Banner>

      {showTabBar && tabItems.length > 0 && (
        <S.TabBar aria-label={`${title} 하위 메뉴`}>
          <S.TabList>
            {tabItems.map((sub, index) => (
              <S.TabItem key={sub.path}>
                <S.TabLink
                  to={sub.path}
                  $active={index === activeIndex}
                  aria-current={index === activeIndex ? 'page' : undefined}
                >
                  {sub.label}
                </S.TabLink>
              </S.TabItem>
            ))}
          </S.TabList>
        </S.TabBar>
      )}

      <S.Content>{children}</S.Content>
    </>
  );
};

export default PageLayout;
