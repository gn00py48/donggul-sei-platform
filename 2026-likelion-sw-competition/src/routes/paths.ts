/**
 * 라우트 경로 상수.
 * URL 세그먼트는 검토용 사이트(연화마당 리뷰본)의 라우트 명명을 그대로 따른다.
 *   intro 인연길 / prog 수행길 / cont 공덕나눔 / rslt 결실마당
 *   club 연등모임 / comm 보리마당 / aply 인연신청 / mypg 마이보리수
 * 컴포넌트에서 문자열을 직접 쓰지 말고 반드시 이 상수를 참조한다.
 */
export const PATH = {
  HOME: '/',

  // 인연길
  INTRO: {
    ABOUT: '/intro/about', // 가치확산 소개
    DIRECTION: '/intro/direction', // 추진 방향
    ACTIVITIES: '/intro/activities', // 주요 활동
    ACTIVITY_DETAIL: '/intro/activities/:activityId',
    TARGET: '/intro/target', // 참여 대상
    ORG: '/intro/org', // 조직 및 담당자
    LOCATION: '/intro/location', // 오시는 길
  },

  // 수행길
  PROG: {
    ABOUT: '/prog/about', // 프로그램 소개
    LEARN: '/prog/learn', // 배움마당 (기본 → 초등)
    LEARN_TARGET: '/prog/learn/:target', // 배움마당 대상별 허브
    /** 대상별 AI 활동 (초등 퀴즈 · 대학생 토론공간 · 교원 프롬프트 공유 …) */
    LEARN_ACTIVITY: '/prog/learn/:target/:activity',
    LEARN_ACTIVITY_WRITE: '/prog/learn/:target/:activity/write',
    LEARN_ACTIVITY_DETAIL: '/prog/learn/:target/:activity/:itemId',
    MATERIALS: '/prog/materials', // 배움자료 목록
    MATERIAL_DETAIL: '/prog/materials/:materialId',
    SCHEDULE: '/prog/schedule', // 배움일정
    APPLY: '/prog/apply', // 배움신청 신청서
    APPLY_DONE: '/prog/apply/done', // 배움신청 완료
  },

  // 공덕나눔
  CONT: {
    LEARN: '/cont/learn', // 배움나눔
    KNOWLEDGE: '/cont/knowledge', // 함께 배움
    SKETCH: '/cont/sketch', // 행사스케치
    SHORTFORM: '/cont/shortform', // 숏폼
    CARDNEWS: '/cont/cardnews', // 카드뉴스
    RESOURCES: '/cont/resources', // 자료실
    DETAIL: '/cont/:category/:contentId',
  },

  // 결실마당
  RSLT: {
    EVENT: '/rslt/event', // 행사 성과
    GALLERY: '/rslt/gallery', // 성과갤러리
    BEST: '/rslt/best', // 우수사례
    ARCHIVE: '/rslt/archive', // 성과 자료집
    DETAIL: '/rslt/:category/:resultId',
  },

  // 연등모임
  CLUB: {
    ABOUT: '/club/about', // 동아리 소개
    ACTIVITY: '/club/activity', // 동아리 활동
    ACTIVITY_DETAIL: '/club/activity/:activityId',
    GALLERY: '/club/gallery', // 활동 갤러리
    GALLERY_DETAIL: '/club/gallery/:galleryId',
    RESULT: '/club/result', // 활동 성과
  },

  // 보리마당
  COMM: {
    NOTICE: '/comm/notice', // 공지사항
    NOTICE_DETAIL: '/comm/notice/:noticeId',
    STORY: '/comm/story', // 보리이야기
    STORY_DETAIL: '/comm/story/:storyId',
    STORY_WRITE: '/comm/story/write',
    QNA: '/comm/qna', // 묻고답하기
    QNA_DETAIL: '/comm/qna/:qnaId',
    QNA_WRITE: '/comm/qna/write',
    TALK: '/comm/talk', // 소통마당
    TALK_DETAIL: '/comm/talk/:talkId',
    TALK_WRITE: '/comm/talk/write',
    FAQ: '/comm/faq', // 자주 묻는 질문
  },

  // 인연신청
  APLY: {
    PROGRAM: '/aply/program', // 참여신청
    PROGRAM_DETAIL: '/aply/program/:programId',
    CLUB: '/aply/club', // 동아리 신청
    HISTORY: '/aply/history', // 신청 내역
    HISTORY_DETAIL: '/aply/history/:applyId',
    INQUIRY: '/aply/inquiry', // 문의하기
    INQUIRY_HISTORY: '/aply/inquiry-history', // 문의 내역
    INQUIRY_DETAIL: '/aply/inquiry-history/:inquiryId',
  },

  // 마이보리수
  MYPG: {
    PROGRAM: '/mypg/program', // 내 프로그램
    APPLY: '/mypg/apply', // 신청 내역
    ACTIVITY: '/mypg/activity', // 활동 이력
    COMPLETE: '/mypg/complete', // 수료 내역
    PORTFOLIO: '/mypg/portfolio', // 나의 포트폴리오
    ACCOUNT: '/mypg/account', // 회원정보 수정
    ACCOUNT_AFFILIATION: '/mypg/account/affiliation', // 소속 변경
    ACCOUNT_ID: '/mypg/account/id', // 아이디 변경 (본인 인증 → 인증번호 → 완료)
    ACCOUNT_PASSWORD: '/mypg/account/password', // 비밀번호 변경 (본인 인증 → 새 비밀번호)
  },

  // 회원 (GNB 비노출 공통 영역)
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    FIND_ID: '/auth/find-id',
    RESET_PASSWORD: '/auth/reset-password',
  },

  // 운영관리 (GNB 비노출 · 관리자 전용)
  ADMN: {
    DASHBOARD: '/admin', // 성과 대시보드
    PROGRAM: '/admin/program', // 프로그램 관리
    APPROVAL: '/admin/approval', // 게시물 승인 (승인요청 기본)
    APPROVAL_TAB: '/admin/approval/:status', // 승인요청 · 승인완료 · 반려
    INQUIRY: '/admin/inquiry', // 문의 답변 (대기 기본)
    INQUIRY_TAB: '/admin/inquiry/:status', // wait · done
    POST_NEW: '/admin/post/new', // 공지·콘텐츠 등록 (3단계)
    POST_EDIT: '/admin/post/:postId/edit', // 공지·콘텐츠 수정
  },

  NOT_FOUND: '*',
} as const;

/** 배움마당 대상 세그먼트 (수행길 3Depth) */
export const LEARN_TARGETS = ['elem', 'middle', 'high', 'univ', 'teacher', 'parent'] as const;
export type LearnTarget = (typeof LEARN_TARGETS)[number];

export const LEARN_TARGET_LABEL: Record<LearnTarget, string> = {
  elem: '초등학생',
  middle: '중학생',
  high: '고등학생',
  univ: '대학생',
  teacher: '교원',
  parent: '학부모',
};

/** 탭·칩처럼 폭이 좁은 곳에서 쓰는 짧은 라벨 (Figma 대상별 프로그램 탭 기준) */
export const LEARN_TARGET_SHORT: Record<LearnTarget, string> = {
  elem: '초등',
  middle: '중등',
  high: '고등',
  univ: '대학생',
  teacher: '교원',
  parent: '학부모',
};

/** :param 자리를 실제 값으로 치환한다. `toPath(PATH.COMM.NOTICE_DETAIL, { noticeId: 3 })` */
export const toPath = (pattern: string, params: Record<string, string | number>) =>
  Object.entries(params).reduce<string>(
    (acc, [key, value]) => acc.replace(`:${key}`, String(value)),
    pattern,
  );
