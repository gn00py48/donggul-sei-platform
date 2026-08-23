import { createElement, lazy, type ComponentType } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import RootLayout from '@/components/layout/RootLayout';
import HomePage from '@/pages/home/HomePage';
import NotFoundPage from '@/pages/error/NotFoundPage';
import { PATH } from './paths';

/**
 * 라우트 단위 코드 스플리팅 헬퍼.
 * lazy() 결과를 모듈 최상단 const 로 두면 react-refresh 규칙에 걸리므로 그때그때 생성한다.
 */
const el = (loader: () => Promise<{ default: ComponentType }>) => createElement(lazy(loader));

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: PATH.HOME, element: <HomePage /> },

      // ── 인연길 ──
      { path: PATH.INTRO.ABOUT, element: el(() => import('@/pages/intro/IntroAboutPage')) },
      { path: PATH.INTRO.DIRECTION, element: el(() => import('@/pages/intro/IntroDirectionPage')) },
      {
        path: PATH.INTRO.ACTIVITIES,
        element: el(() => import('@/pages/intro/IntroActivitiesPage')),
      },
      {
        path: PATH.INTRO.ACTIVITY_DETAIL,
        element: el(() => import('@/pages/intro/IntroActivityDetailPage')),
      },
      { path: PATH.INTRO.TARGET, element: el(() => import('@/pages/intro/IntroTargetPage')) },
      { path: PATH.INTRO.ORG, element: el(() => import('@/pages/intro/IntroOrgPage')) },
      { path: PATH.INTRO.LOCATION, element: el(() => import('@/pages/intro/IntroLocationPage')) },

      // ── 수행길 ──
      { path: PATH.PROG.ABOUT, element: el(() => import('@/pages/prog/ProgAboutPage')) },
      { path: PATH.PROG.LEARN, element: <Navigate to="/prog/learn/elem" replace /> },
      { path: PATH.PROG.LEARN_TARGET, element: el(() => import('@/pages/prog/ProgLearnPage')) },

      // 배움마당 대상별 AI 활동 (PROG_002-01~06). 활동 목록은 constants/learn.ts 가 정의하고,
      // 화면은 대상×활동 조합마다 달라 정적 경로로 하나씩 등록한다.
      {
        path: '/prog/learn/elem/quiz',
        element: el(() => import('@/pages/prog/learn/elem/ElemQuizPage')),
      },
      {
        path: '/prog/learn/middle/mentor',
        element: el(() => import('@/pages/prog/learn/middle/MiddleMentorPage')),
      },
      {
        path: '/prog/learn/high/mentoring',
        element: el(() => import('@/pages/prog/learn/high/HighMentoringPage')),
      },
      {
        path: '/prog/learn/high/portfolio',
        element: el(() => import('@/pages/prog/learn/high/HighPortfolioPage')),
      },
      {
        path: '/prog/learn/high/portfolio/:itemId',
        element: el(() => import('@/pages/prog/learn/high/HighPortfolioDetailPage')),
      },
      {
        path: '/prog/learn/univ/forum',
        element: el(() => import('@/pages/prog/learn/univ/UnivForumPage')),
      },
      {
        path: '/prog/learn/univ/forum/write',
        element: el(() => import('@/pages/prog/learn/univ/UnivForumWritePage')),
      },
      {
        path: '/prog/learn/univ/forum/:itemId',
        element: el(() => import('@/pages/prog/learn/univ/UnivForumDetailPage')),
      },
      {
        path: '/prog/learn/univ/career',
        element: el(() => import('@/pages/prog/learn/univ/UnivCareerPage')),
      },
      {
        path: '/prog/learn/univ/career/:itemId',
        element: el(() => import('@/pages/prog/learn/univ/UnivCareerDetailPage')),
      },
      {
        path: '/prog/learn/univ/resume',
        element: el(() => import('@/pages/prog/learn/univ/UnivResumePage')),
      },
      {
        path: '/prog/learn/teacher/ethics',
        element: el(() => import('@/pages/prog/learn/teacher/TeacherEthicsPage')),
      },
      {
        path: '/prog/learn/teacher/ethics/:itemId',
        element: el(() => import('@/pages/prog/learn/teacher/TeacherEthicsDetailPage')),
      },
      {
        path: '/prog/learn/teacher/prompt',
        element: el(() => import('@/pages/prog/learn/teacher/TeacherPromptPage')),
      },
      {
        path: '/prog/learn/teacher/prompt/:itemId',
        element: el(() => import('@/pages/prog/learn/teacher/TeacherPromptDetailPage')),
      },
      {
        path: '/prog/learn/parent/kiosk',
        element: el(() => import('@/pages/prog/learn/parent/ParentKioskPage')),
      },
      {
        path: '/prog/learn/parent/meditation',
        element: el(() => import('@/pages/prog/learn/parent/ParentMeditationPage')),
      },
      { path: PATH.PROG.MATERIALS, element: el(() => import('@/pages/content/ContentListPage')) },
      {
        path: PATH.PROG.MATERIAL_DETAIL,
        element: el(() => import('@/pages/content/ContentDetailPage')),
      },
      { path: PATH.PROG.SCHEDULE, element: el(() => import('@/pages/prog/ProgSchedulePage')) },
      { path: PATH.PROG.APPLY_DONE, element: el(() => import('@/pages/prog/ProgApplyDonePage')) },
      { path: PATH.PROG.APPLY, element: el(() => import('@/pages/prog/ProgApplyPage')) },

      // ── 공덕나눔 · 결실마당 (공통 목록/상세 템플릿) ──
      { path: '/cont/:category', element: el(() => import('@/pages/content/ContentListPage')) },
      {
        path: '/cont/:category/:contentId',
        element: el(() => import('@/pages/content/ContentDetailPage')),
      },
      { path: '/rslt/:category', element: el(() => import('@/pages/content/ContentListPage')) },
      {
        path: '/rslt/:category/:contentId',
        element: el(() => import('@/pages/content/ContentDetailPage')),
      },

      // ── 연등모임 ──
      { path: PATH.CLUB.ABOUT, element: el(() => import('@/pages/club/ClubAboutPage')) },
      { path: PATH.CLUB.ACTIVITY, element: el(() => import('@/pages/content/ContentListPage')) },
      {
        path: PATH.CLUB.ACTIVITY_DETAIL,
        element: el(() => import('@/pages/content/ContentDetailPage')),
      },
      { path: PATH.CLUB.GALLERY, element: el(() => import('@/pages/content/ContentListPage')) },
      {
        path: PATH.CLUB.GALLERY_DETAIL,
        element: el(() => import('@/pages/content/ContentDetailPage')),
      },
      { path: PATH.CLUB.RESULT, element: el(() => import('@/pages/club/ClubResultPage')) },

      // ── 보리마당 ──
      { path: PATH.COMM.FAQ, element: el(() => import('@/pages/community/FaqPage')) },
      { path: PATH.COMM.STORY_WRITE, element: el(() => import('@/pages/community/BoardWritePage')) },
      { path: PATH.COMM.QNA_WRITE, element: el(() => import('@/pages/community/BoardWritePage')) },
      { path: PATH.COMM.TALK_WRITE, element: el(() => import('@/pages/community/BoardWritePage')) },
      { path: '/comm/:board', element: el(() => import('@/pages/community/BoardListPage')) },
      {
        path: '/comm/:board/:postId',
        element: el(() => import('@/pages/community/BoardDetailPage')),
      },

      // ── 인연신청 ──
      { path: PATH.APLY.PROGRAM, element: el(() => import('@/pages/apply/ApplyProgramPage')) },
      { path: PATH.APLY.PROGRAM_DETAIL, element: el(() => import('@/pages/prog/ProgApplyPage')) },
      { path: PATH.APLY.CLUB, element: el(() => import('@/pages/apply/ApplyClubPage')) },
      { path: PATH.APLY.HISTORY, element: el(() => import('@/pages/apply/ApplyHistoryPage')) },
      {
        path: PATH.APLY.HISTORY_DETAIL,
        element: el(() => import('@/pages/apply/ApplyHistoryDetailPage')),
      },
      { path: PATH.APLY.INQUIRY, element: el(() => import('@/pages/apply/InquiryPage')) },
      {
        path: PATH.APLY.INQUIRY_HISTORY,
        element: el(() => import('@/pages/apply/InquiryHistoryPage')),
      },
      {
        path: PATH.APLY.INQUIRY_DETAIL,
        element: el(() => import('@/pages/apply/InquiryDetailPage')),
      },

      // ── 마이보리수 ──
      { path: PATH.MYPG.PROGRAM, element: el(() => import('@/pages/mypage/MyProgramPage')) },
      { path: PATH.MYPG.APPLY, element: el(() => import('@/pages/apply/ApplyHistoryPage')) },
      { path: PATH.MYPG.ACTIVITY, element: el(() => import('@/pages/mypage/MyActivityPage')) },
      { path: PATH.MYPG.COMPLETE, element: el(() => import('@/pages/mypage/MyCompletePage')) },
      { path: PATH.MYPG.PORTFOLIO, element: el(() => import('@/pages/mypage/MyPortfolioPage')) },
      { path: PATH.MYPG.ACCOUNT, element: el(() => import('@/pages/mypage/MyAccountPage')) },
      {
        path: PATH.MYPG.ACCOUNT_AFFILIATION,
        element: el(() => import('@/pages/mypage/account/AccountAffiliationPage')),
      },
      {
        path: PATH.MYPG.ACCOUNT_ID,
        element: el(() => import('@/pages/mypage/account/AccountIdPage')),
      },
      {
        path: PATH.MYPG.ACCOUNT_PASSWORD,
        element: el(() => import('@/pages/mypage/account/AccountPasswordPage')),
      },

      // ── 회원 (GNB 비노출) ──
      { path: PATH.AUTH.LOGIN, element: el(() => import('@/pages/auth/LoginPage')) },
      { path: PATH.AUTH.SIGNUP, element: el(() => import('@/pages/auth/SignupPage')) },
      { path: PATH.AUTH.FIND_ID, element: el(() => import('@/pages/auth/FindAccountPage')) },
      { path: PATH.AUTH.RESET_PASSWORD, element: el(() => import('@/pages/auth/FindAccountPage')) },

      // ── 운영관리 (GNB 비노출 · 관리자 전용) ──
      { path: PATH.ADMN.DASHBOARD, element: el(() => import('@/pages/admin/AdminDashboardPage')) },
      { path: PATH.ADMN.PROGRAM, element: el(() => import('@/pages/admin/AdminProgramPage')) },
      { path: PATH.ADMN.APPROVAL, element: <Navigate to="/admin/approval/request" replace /> },
      {
        path: PATH.ADMN.APPROVAL_TAB,
        element: el(() => import('@/pages/admin/AdminApprovalPage')),
      },
      { path: PATH.ADMN.INQUIRY, element: <Navigate to="/admin/inquiry/wait" replace /> },
      { path: PATH.ADMN.INQUIRY_TAB, element: el(() => import('@/pages/admin/AdminInquiryPage')) },
      { path: PATH.ADMN.POST_NEW, element: el(() => import('@/pages/admin/AdminPostNewPage')) },
      { path: PATH.ADMN.POST_EDIT, element: el(() => import('@/pages/admin/AdminPostEditPage')) },

      { path: PATH.NOT_FOUND, element: <NotFoundPage /> },
    ],
  },
]);
