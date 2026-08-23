import { useLocation } from 'react-router-dom';
import { getContentPageConfig, type ContentPageConfig } from '@/constants/contentPages';

interface ContentPageInfo {
  /** 1Depth 메뉴 키 (cont · rslt · club · prog) */
  menuKey: string;
  /** 2Depth 세그먼트 (learn · knowledge · materials …) */
  category: string;
  /** 목록/상세 화면 설정. 등록되지 않은 경로면 undefined */
  config?: ContentPageConfig;
  /** 목록 화면 경로 — 상세에서 "목록으로" 이동에 사용 */
  listPath: string;
}

/**
 * URL 에서 콘텐츠 화면 설정을 뽑아낸다.
 * `/cont/learn`, `/cont/learn/3`, `/prog/materials` 모두 동일하게 처리한다.
 */
export const useContentPage = (): ContentPageInfo => {
  const { pathname } = useLocation();
  const [, menuKey = '', category = ''] = pathname.split('/');

  return {
    menuKey,
    category,
    config: getContentPageConfig(menuKey, category),
    listPath: `/${menuKey}/${category}`,
  };
};
