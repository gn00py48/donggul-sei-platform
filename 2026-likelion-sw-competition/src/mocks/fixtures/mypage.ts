/**
 * 마이보리수 · 인연신청 내역 화면 목업 데이터.
 * 각 페이지에 흩어져 있던 하드코딩 배열을 한곳에 모은다.
 * 실제 서비스에서는 서버에서 회원별로 내려온다.
 */
import { PHOTOS } from '@/constants/images';

// ── 보리수 성장 (MYPG_001 · MYPG_003 상단 공통) ─────────────────────────

export const GROWTH_STAGES = ['씨앗', '새싹', '묘목', '보리수', '개화', '열반'] as const;
export type GrowthStage = (typeof GROWTH_STAGES)[number];

/** 현재 성장 지수 — Figma 시안의 611/1000 */
export const GROWTH = {
  score: 611,
  maxScore: 1000,
} as const;

/** 점수가 도달한 단계 인덱스 (0 ~ 5) */
export const growthStageIndex = (score: number, maxScore: number) =>
  Math.min(GROWTH_STAGES.length - 1, Math.floor((score / maxScore) * GROWTH_STAGES.length));

/** MYPG_003 하단 단계 스트립 — 단계별 누적 활동(강의) 수 */
export const STAGE_ACTIVITIES: { stage: GrowthStage; count: number }[] = [
  { stage: '씨앗', count: 3 },
  { stage: '새싹', count: 3 },
  { stage: '묘목', count: 3 },
  { stage: '보리수', count: 3 },
  { stage: '개화', count: 3 },
  { stage: '열반', count: 3 },
];

// ── 활동 이력 (MYPG_003) ────────────────────────────────────────────────

export interface ActivityItem {
  id: number;
  title: string;
  source: string;
  date: string;
  tag: string;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 1,
    title: '초등 SW 놀이터 1기 참여',
    source: '수행길 · 배움마당',
    date: '2026.06.20',
    tag: '교육',
  },
  {
    id: 2,
    title: '멋쟁이사자처럼 정기 세션',
    source: '연등모임 · 동아리 활동',
    date: '2026.06.12',
    tag: '동아리',
  },
  {
    id: 3,
    title: '2026 상반기 성과공유회 참석',
    source: '결실마당 · 행사 성과',
    date: '2026.05.22',
    tag: '행사',
  },
  {
    id: 4,
    title: '지역 아동센터 교육봉사',
    source: 'HI-SW 봉사단',
    date: '2026.04.02',
    tag: '봉사',
  },
];

// ── 강의형 리스트 공통 (MYPG_001 나의 강의실 · MYPG_004 수료 내역) ──────

export interface LectureItem {
  id: number;
  /** 분류 (예: 개발/프로그래밍) */
  category: string;
  title: string;
  /** 진도율 % */
  progress: number;
  /** 총 강의 수 */
  lectureCount: number;
  /** 총 시간 */
  hours: number;
  /** 대표 사진. 없으면 브랜드 플레이스홀더로 렌더링된다 */
  thumbnailUrl?: string;
}

// ── 내 프로그램 (MYPG_001) ──────────────────────────────────────────────

export interface MyLectureItem extends LectureItem {
  /** 저장한 강의 여부 */
  saved: boolean;
}

/** 나의 강의실 요약 — Figma 시안 수치 */
export const LECTURE_STATS = {
  completed: 3, // 이수 완료
  ongoing: 2, // 수강 중
  saved: 9, // 저장한 강의
  total: 18, // 누적 학습
} as const;

export const MY_LECTURES: MyLectureItem[] = [
  {
    id: 1,
    category: '개발/프로그래밍',
    title: '자바 공부 초급',
    progress: 62,
    lectureCount: 12,
    hours: 3,
    saved: true,
    thumbnailUrl: PHOTOS.lecture,
  },
  {
    id: 2,
    category: 'AI 리터러시',
    title: 'AI와 함께하는 첫 코딩',
    progress: 100,
    lectureCount: 8,
    hours: 2,
    saved: false,
    thumbnailUrl: PHOTOS.class,
  },
  {
    id: 3,
    category: '데이터',
    title: '데이터 분석 입문',
    progress: 45,
    lectureCount: 10,
    hours: 4,
    saved: true,
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 4,
    category: '개발/프로그래밍',
    title: '블록코딩으로 만드는 게임',
    progress: 0,
    lectureCount: 6,
    hours: 2,
    saved: true,
    thumbnailUrl: PHOTOS.hackathon,
  },
];

// ── 수료 내역 (MYPG_004) ────────────────────────────────────────────────

export interface CompletionItem extends LectureItem {
  /** 이수 완료일 */
  completedAt: string;
  /** 수료증 발급 여부 */
  certificateIssued: boolean;
}

/** 수료 내역 요약 — Figma 시안 수치 */
export const COMPLETE_STATS = {
  completed: 5, // 수료 완료
  certificates: 5, // 수료증 발급
  programs: 8, // 이수 프로그램
  totalHours: 42, // 누적 이수 시간
} as const;

export const COMPLETIONS: CompletionItem[] = [
  {
    id: 1,
    category: '개발/프로그래밍',
    title: '초등 SW 놀이터 1기',
    progress: 100,
    lectureCount: 12,
    hours: 3,
    completedAt: '2026.07.11',
    certificateIssued: true,
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 2,
    category: '데이터',
    title: '데이터 리터러시 오픈 특강',
    progress: 100,
    lectureCount: 4,
    hours: 2,
    completedAt: '2026.05.04',
    certificateIssued: true,
    thumbnailUrl: PHOTOS.hackathon,
  },
  {
    id: 3,
    category: 'AI 리터러시',
    title: '교원 AI 윤리 연수',
    progress: 100,
    lectureCount: 6,
    hours: 3,
    completedAt: '2026.02.28',
    certificateIssued: false,
    thumbnailUrl: PHOTOS.seminar,
  },
  {
    id: 4,
    category: '개발/프로그래밍',
    title: '자바 공부 초급',
    progress: 100,
    lectureCount: 12,
    hours: 3,
    completedAt: '2026.01.24',
    certificateIssued: true,
    thumbnailUrl: PHOTOS.mou,
  },
];

// ── 나의 포트폴리오 (MYPG_005) ──────────────────────────────────────────

export interface PortfolioItem {
  id: number;
  title: string;
  /** 출처 (1Depth · 2Depth) */
  source: string;
  date: string;
  /** 썸네일 플레이스홀더에 표시할 유형 */
  tag: string;
  /** 대표 사진. 없으면 브랜드 플레이스홀더로 렌더링된다 */
  thumbnailUrl?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: '초등 SW 놀이터 멘토링 산출물',
    source: '수행길 · 배움마당',
    date: '2026.05.22',
    tag: '산출물',
    thumbnailUrl: PHOTOS.seminar,
  },
  {
    id: 2,
    title: 'AI 기초 퀴즈 우수 수료',
    source: '수행길 · 배움마당',
    date: '2026.05.10',
    tag: '수료',
    thumbnailUrl: PHOTOS.mou,
  },
  {
    id: 3,
    title: '멋사 아이디어톤 프로젝트',
    source: '연등모임',
    date: '2026.05.09',
    tag: '프로젝트',
    thumbnailUrl: PHOTOS.lecture,
  },
  {
    id: 4,
    title: '성과공유회 발표 자료',
    source: '결실마당',
    date: '2026.05.22',
    tag: '발표자료',
    thumbnailUrl: PHOTOS.class,
  },
  {
    id: 5,
    title: 'HI-SW 봉사단 활동 인증',
    source: '연등모임',
    date: '2026.04.02',
    tag: '인증',
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 6,
    title: '교원 AI 윤리 연수 수료증',
    source: '수행길 · 배움마당',
    date: '2026.02.28',
    tag: '수료증',
    thumbnailUrl: PHOTOS.hackathon,
  },
  {
    id: 7,
    title: '데이터 분석 부트캠프 결과물',
    source: '수행길 · 배움마당',
    date: '2026.01.24',
    tag: '산출물',
    thumbnailUrl: PHOTOS.seminar,
  },
  {
    id: 8,
    title: '2025 연간 활동 리포트',
    source: '마이보리수',
    date: '2025.12.20',
    tag: '리포트',
    thumbnailUrl: PHOTOS.mou,
  },
];

// ── 신청 내역 (APLY_003-01/02 · MYPG_002) ───────────────────────────────

export type ApplyStatus = '접수' | '승인대기' | '승인' | '반려';

export interface ApplyHistoryItem {
  id: number;
  title: string;
  type: '프로그램' | '동아리';
  appliedAt: string;
  status: ApplyStatus;
  /** 상세 본문 (신청 안내) */
  body: string;
  /** 첨부 신청서 이름 */
  attachment?: string;
}

export const APPLY_HISTORY: ApplyHistoryItem[] = [
  {
    id: 1,
    title: '초등 SW 놀이터',
    type: '프로그램',
    appliedAt: '2026.06.02',
    status: '승인',
    body: '초등 SW 놀이터 1기 참여 신청입니다. 승인이 완료되어 6월 20일부터 매주 토요일 10시에 진행됩니다. 첫 수업 전 오리엔테이션 안내 메일을 확인해 주세요.',
    attachment: '초등 SW 놀이터 참여 신청서',
  },
  {
    id: 2,
    title: '교원 AI 활용 특강',
    type: '프로그램',
    appliedAt: '2026.06.06',
    status: '승인대기',
    body: '교원 AI 활용 특강 신청입니다. 운영팀 검토 후 승인 여부가 순차적으로 안내됩니다. 승인 결과는 등록하신 이메일로도 발송됩니다.',
    attachment: '교원 연수 참여 신청서',
  },
  {
    id: 3,
    title: '멋쟁이사자처럼',
    type: '동아리',
    appliedAt: '2026.05.28',
    status: '접수',
    body: '멋쟁이사자처럼 동아리 가입 신청입니다. 접수가 완료되었으며 서류 검토 후 면접 일정이 안내됩니다.',
    attachment: '동아리 가입 신청서',
  },
  {
    id: 4,
    title: '중등 AI 기초 캠프',
    type: '프로그램',
    appliedAt: '2026.03.04',
    status: '반려',
    body: '중등 AI 기초 캠프 신청입니다. 신청 대상(중학생) 확인이 어려워 반려되었습니다. 소속 인증 후 다시 신청해 주세요.',
  },
];

// ── 문의 내역 (APLY_005-01/02) ──────────────────────────────────────────

export type InquiryStatus = '답변대기' | '답변완료';

export interface InquiryItem {
  id: number;
  category: string;
  title: string;
  date: string;
  status: InquiryStatus;
  views: number;
  body: string;
  answer?: string;
  answeredAt?: string;
}

export const INQUIRIES: InquiryItem[] = [
  {
    id: 1,
    category: '기관·단체 협력',
    title: '지역 아동센터 SW 교실 협력 문의',
    date: '2026.05.21',
    status: '답변완료',
    views: 88,
    body: '중구 관내 아동센터에서 SW 교실을 운영하고 싶습니다. 협력 절차가 궁금합니다.',
    answer:
      '기관 단위 협력은 사전 협의 후 진행됩니다. 담당자가 이메일로 일정 조율 안내를 드리겠습니다.',
    answeredAt: '2026.05.23',
  },
  {
    id: 2,
    category: '프로그램 신청',
    title: '초등 SW 놀이터 대기 순번 문의',
    date: '2026.06.03',
    status: '답변대기',
    views: 12,
    body: '정원이 마감되어 대기로 접수했는데 순번 확인이 가능할까요?',
  },
  {
    id: 3,
    category: '프로그램 신청',
    title: '해커톤 신청 취소 방법 궁금합니다',
    date: '2026.05.23',
    status: '답변완료',
    views: 88,
    body: '해커톤을 신청했는데 일정이 겹쳐 취소하고 싶습니다. 어디서 취소할 수 있나요?',
    answer:
      '마이보리수 > 신청 내역에서 해당 신청 건을 선택한 뒤 운영팀 문의로 취소를 요청하시면 됩니다. 행사 3일 전까지 취소가 가능합니다.',
    answeredAt: '2026.05.24',
  },
  {
    id: 4,
    category: '수료·증명',
    title: '수료증 재발급이 가능한가요?',
    date: '2026.05.12',
    status: '답변대기',
    views: 35,
    body: '작년에 이수한 과정의 수료증을 분실했습니다. 재발급 절차를 알고 싶습니다.',
  },
];
