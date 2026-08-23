import type { SubMenu } from '@/constants/menu';
import { PATH } from '@/routes/paths';

/**
 * 운영관리(관리자) 영역 상수.
 * GNB 에 노출되지 않으므로 menu.ts 와 분리해 관리한다.
 */

export const ADMIN_BANNER = {
  title: '관리자 페이지',
  description: 'SW 교육원 홈페이지를 위해 노력해주세요.',
} as const;

/** 관리자 상단 영역 이동 (배너 아래 공통) */
export const ADMIN_SECTIONS: SubMenu[] = [
  { label: '대시보드', path: PATH.ADMN.DASHBOARD },
  { label: '프로그램', path: PATH.ADMN.PROGRAM },
  { label: '게시물 승인', path: PATH.ADMN.APPROVAL },
  { label: '문의답변', path: PATH.ADMN.INQUIRY },
  { label: '게시물 등록', path: PATH.ADMN.POST_NEW },
];

/** 게시물 승인 상태 탭 (Figma ADMN_002 · 승인요청 / 승인완료 / 반려) */
export const APPROVAL_TABS = [
  { key: 'request', label: '승인요청' },
  { key: 'done', label: '승인완료' },
  { key: 'rejected', label: '반려' },
] as const;
export type ApprovalStatusKey = (typeof APPROVAL_TABS)[number]['key'];

/** 문의 답변 상태 탭 (Figma ADMN_003 · 답변 대기 / 답변 완료) */
export const INQUIRY_TABS = [
  { key: 'wait', label: '답변 대기' },
  { key: 'done', label: '답변 완료' },
] as const;
export type InquiryStatusKey = (typeof INQUIRY_TABS)[number]['key'];

/** 게시물 등록 3단계 (Figma ADMN_004-01 · 글 유형 선택 → 글 작성 → 업로드) */
export const POST_STEPS = ['글 유형 선택', '글 작성', '업로드'] as const;

/**
 * 등록 가능한 게시판.
 * Figma 유형 선택 화면의 메뉴별 컬럼 구성을 그대로 옮겼다.
 */
export const POST_TARGETS: { menu: string; boards: string[] }[] = [
  { menu: '보리마당', boards: ['공지사항', '보리이야기'] },
  { menu: '인연길', boards: ['주요 활동', '참여 대상'] },
  { menu: '수행길', boards: ['프로그램 소개', '배움마당', '배움자료', '배움일정'] },
  {
    menu: '공덕나눔',
    boards: ['배움나눔', '함께 배움', '행사스케치', '카드뉴스', '숏폼', '자료실'],
  },
  { menu: '결실마당', boards: ['행사 성과', '성과갤러리', '우수사례', '성과 자료집'] },
];

/** 승인 요청이 들어오는 소속 (Figma 사이드 필터) */
export const APPROVAL_ORGS = ['전체', 'HI-SW 봉사단', '멋쟁이사자처럼', '팜시스템'] as const;
