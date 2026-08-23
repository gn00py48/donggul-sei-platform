/** 목록 API 공통 응답 */
export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}

/** 공덕나눔 · 결실마당 · 연등모임에서 공유하는 콘텐츠 단위 */
export interface ContentItem {
  id: number;
  title: string;
  /** 유형 (교육 동영상 · 특강 영상 · 행사스케치 등) */
  category: string;
  /** 등록 주체 (SW 교육원 · 멋쟁이사자처럼 · HI-SW 봉사단 등) */
  author?: string;
  date: string;
  thumbnailUrl?: string;
  views: number;
  /** 상세 본문 */
  body?: string;
  /** 자료실 첨부 */
  fileName?: string;
  fileSize?: string;
}

export type ProgramStatus = '모집중' | '접수예정' | '진행중' | '종료';

/** 수행길 · 인연신청에서 공유하는 프로그램 단위 */
export interface Program {
  id: number;
  title: string;
  status: ProgramStatus;
  /** 신청 기간 표기 (예: 2026.06.01~06.15) */
  applyPeriod: string;
  /** 운영 기간 표기 */
  runPeriod: string;
  /** 대상 라벨 (초등학생 · 교원 …) */
  target: string;
  /** 마감까지 남은 일수. 종료된 건은 없음 */
  dday?: number;
  description?: string;
}

export type PostStatus = '답변대기' | '답변완료';

/** 보리마당 게시글 */
export interface Post {
  id: number;
  title: string;
  author: string;
  date: string;
  views: number;
  /** 상단 고정 공지 */
  pinned?: boolean;
  status?: PostStatus;
  /** 분류 (보리이야기 '참여자 이야기' · 소통마당 '후기' 등). 목록 상단 분류 탭이 이 값으로 거른다 */
  category?: string;
  /** 첨부파일 보유 여부 — 목록에 파일 아이콘으로 표시 */
  hasFile?: boolean;
  body?: string;
  answer?: string;
}

export type NewsKind = '성과' | '공지사항' | '일정';

/** 홈 하단 「소식 & 일정」 통합 목록 항목 */
export interface NewsItem {
  id: number;
  kind: NewsKind;
  title: string;
  date: string;
  /** 일정 항목만 D-day 병기 */
  dday?: number;
  /** 항목 선택 시 이동할 경로 */
  href: string;
}

/** 홈 「지금, 연화마당에서 함께해요」 항목 */
export interface OngoingProgram {
  id: number;
  status: Extract<ProgramStatus, '모집중' | '진행중'>;
  title: string;
  period: string;
  href: string;
}

/** 홈 「사용자별 맞춤형 서비스 제공」 대상 7종 */
export interface TailoredTarget {
  key: string;
  label: string;
  emoji: string;
  badge: string;
  headline: string;
  keywords: string;
  ctaLabel: string;
  ctaHref: string;
}
