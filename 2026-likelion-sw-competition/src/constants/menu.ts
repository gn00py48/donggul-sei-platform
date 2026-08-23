import { PATH } from '@/routes/paths';

/**
 * 메뉴 단일 정의(Single Source of Truth).
 * GNB · 2Depth 탭바 · 브레드크럼이 전부 이 배열 하나를 읽는다.
 * 메뉴가 바뀌면 여기만 고치면 전 화면에 반영된다.
 *
 * 기준 : 검토용 사이트(연화마당 리뷰본) 확정 구조 — 1Depth 9개
 */

export interface SubMenu {
  /** 2Depth 라벨 */
  label: string;
  /** 이동 경로 */
  path: string;
}

export interface MainMenu {
  /** 메뉴 식별자 (화면 ID 접두어와 동일) */
  key: string;
  /** 1Depth 라벨 */
  label: string;
  /** 1Depth 클릭 시 이동할 기본 경로 (= 첫 번째 2Depth) */
  path: string;
  children: SubMenu[];
}

export const MAIN_MENUS: MainMenu[] = [
  {
    key: 'intro',
    label: '인연길',
    path: PATH.INTRO.ABOUT,
    children: [
      { label: '가치확산 소개', path: PATH.INTRO.ABOUT },
      { label: '추진 방향', path: PATH.INTRO.DIRECTION },
      { label: '주요 활동', path: PATH.INTRO.ACTIVITIES },
      { label: '참여 대상', path: PATH.INTRO.TARGET },
      { label: '조직 및 담당자', path: PATH.INTRO.ORG },
      { label: '오시는 길', path: PATH.INTRO.LOCATION },
    ],
  },
  {
    key: 'prog',
    label: '수행길',
    path: PATH.PROG.ABOUT,
    children: [
      { label: '프로그램 소개', path: PATH.PROG.ABOUT },
      { label: '배움마당', path: PATH.PROG.LEARN },
      { label: '배움자료', path: PATH.PROG.MATERIALS },
      { label: '배움일정', path: PATH.PROG.SCHEDULE },
      { label: '배움신청', path: PATH.PROG.APPLY },
    ],
  },
  {
    key: 'cont',
    label: '공덕나눔',
    path: PATH.CONT.LEARN,
    children: [
      { label: '배움나눔', path: PATH.CONT.LEARN },
      { label: '함께 배움', path: PATH.CONT.KNOWLEDGE },
      { label: '행사스케치', path: PATH.CONT.SKETCH },
      { label: '숏폼', path: PATH.CONT.SHORTFORM },
      { label: '카드뉴스', path: PATH.CONT.CARDNEWS },
      { label: '자료실', path: PATH.CONT.RESOURCES },
    ],
  },
  {
    key: 'rslt',
    label: '결실마당',
    path: PATH.RSLT.EVENT,
    children: [
      { label: '행사 성과', path: PATH.RSLT.EVENT },
      { label: '성과갤러리', path: PATH.RSLT.GALLERY },
      { label: '우수사례', path: PATH.RSLT.BEST },
      { label: '성과 자료집', path: PATH.RSLT.ARCHIVE },
    ],
  },
  {
    key: 'club',
    label: '연등모임',
    path: PATH.CLUB.ABOUT,
    children: [
      { label: '동아리 소개', path: PATH.CLUB.ABOUT },
      { label: '동아리 활동', path: PATH.CLUB.ACTIVITY },
      { label: '활동 갤러리', path: PATH.CLUB.GALLERY },
      { label: '활동 성과', path: PATH.CLUB.RESULT },
    ],
  },
  {
    key: 'comm',
    label: '보리마당',
    path: PATH.COMM.NOTICE,
    children: [
      { label: '공지사항', path: PATH.COMM.NOTICE },
      { label: '보리이야기', path: PATH.COMM.STORY },
      { label: '묻고답하기', path: PATH.COMM.QNA },
      { label: '소통마당', path: PATH.COMM.TALK },
      { label: '자주 묻는 질문', path: PATH.COMM.FAQ },
    ],
  },
  {
    key: 'aply',
    label: '인연신청',
    path: PATH.APLY.PROGRAM,
    children: [
      { label: '참여신청', path: PATH.APLY.PROGRAM },
      { label: '동아리 신청', path: PATH.APLY.CLUB },
      { label: '신청 내역', path: PATH.APLY.HISTORY },
      { label: '문의하기', path: PATH.APLY.INQUIRY },
      { label: '문의 내역', path: PATH.APLY.INQUIRY_HISTORY },
    ],
  },
  {
    key: 'mypg',
    label: '마이보리수',
    path: PATH.MYPG.PROGRAM,
    children: [
      { label: '내 프로그램', path: PATH.MYPG.PROGRAM },
      { label: '신청 내역', path: PATH.MYPG.APPLY },
      { label: '활동 이력', path: PATH.MYPG.ACTIVITY },
      { label: '수료 내역', path: PATH.MYPG.COMPLETE },
      { label: '나의 포트폴리오', path: PATH.MYPG.PORTFOLIO },
      { label: '회원정보 수정', path: PATH.MYPG.ACCOUNT },
    ],
  },
];

/** 로그인해야 접근 가능한 1Depth */
export const AUTH_REQUIRED_MENU_KEYS = ['aply', 'mypg'] as const;

/** 현재 경로가 속한 1Depth 메뉴를 찾는다 (`/cont/learn/3` → 공덕나눔) */
export const findMainMenu = (pathname: string): MainMenu | undefined =>
  MAIN_MENUS.find((menu) => pathname.startsWith(`/${menu.key}`));

/** 현재 경로가 속한 2Depth 인덱스를 찾는다. 없으면 0 */
export const findSubMenuIndex = (menu: MainMenu, pathname: string): number => {
  const exact = menu.children.findIndex((sub) => sub.path === pathname);
  if (exact !== -1) return exact;

  // 상세/작성 화면은 목록 탭을 선택 상태로 유지한다
  const partial = menu.children.findIndex(
    (sub) => sub.path !== menu.path && pathname.startsWith(sub.path),
  );
  return partial === -1 ? 0 : partial;
};

/** 푸터 '바로가기' — GNB와 동일 구성 */
export const FOOTER_LINKS = MAIN_MENUS.map(({ label, path }) => ({ label, path }));

export const FOOTER_SUPPORT_LINKS: SubMenu[] = [
  { label: '공지사항', path: PATH.COMM.NOTICE },
  { label: '자주 묻는 질문', path: PATH.COMM.FAQ },
  { label: '문의하기', path: PATH.APLY.INQUIRY },
  { label: '오시는 길', path: PATH.INTRO.LOCATION },
];

export const SITE_INFO = {
  name: '연화마당',
  fullName: '동국대학교 SW·AI 가치확산 플랫폼',
  description:
    '동국대학교 SW·AI 가치확산 플랫폼. 초등부터 학부모까지, 모두의 내일을 밝히는 SW·AI 배움과 나눔의 마당입니다.',
  address: '04620 서울특별시 중구 필동로 1길 30 동국대학교 SW교육원(정보문화관 P306호)',
  tel: '02-2290-1399',
  email: 'swai@dongguk.edu',
  copyright: 'COPYRIGHT © 2026 DONGGUK UNIVERSITY SW·AI. ALL RIGHTS RESERVED.',
} as const;
