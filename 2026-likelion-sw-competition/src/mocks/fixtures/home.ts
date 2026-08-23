import { PATH, toPath } from '@/routes/paths';
import type { NewsItem, OngoingProgram, TailoredTarget } from '@/types';

/** 홈 상단 「지금, 연화마당에서 함께해요」 */
export const ONGOING_PROGRAMS: OngoingProgram[] = [
  {
    id: 1,
    status: '모집중',
    title: 'AI·SW 체험교육',
    period: '신청 8.10 ~ 8.20',
    href: toPath(PATH.APLY.PROGRAM_DETAIL, { programId: 1 }),
  },
  {
    id: 2,
    status: '모집중',
    title: '교원 AI 활용 특강',
    period: '신청 8.12 ~ 8.25',
    href: toPath(PATH.APLY.PROGRAM_DETAIL, { programId: 2 }),
  },
  {
    id: 3,
    status: '진행중',
    title: '연등모임 가치확산 활동',
    period: '8월 프로그램',
    href: PATH.CLUB.ACTIVITY,
  },
];

/**
 * 홈 「사용자별 맞춤형 서비스 제공」 대상 7종.
 * 검토 사이트 기준이라 수행길 배움마당의 6종(초등·중등·고등·대학생·교원·학부모)과 구분이 다르다.
 */
export const TAILORED_TARGETS: TailoredTarget[] = [
  {
    key: 'elem-middle',
    label: '초·중',
    emoji: '🧩',
    badge: '초·중학생 맞춤 추천',
    headline: '반야와 함께 퀴즈로 시작하는 재미있는 SW·AI 입문',
    keywords: 'AI 퀴즈 · 블록코딩 · 체험교실',
    ctaLabel: '퀴즈 시작하기',
    ctaHref: toPath(PATH.PROG.LEARN_TARGET, { target: 'elem' }),
  },
  {
    key: 'high',
    label: '고등',
    emoji: '🎯',
    badge: '고등학생 맞춤 추천',
    headline: '진로와 포트폴리오를 연결하는 AI 멘토링',
    keywords: 'AI 멘토링 · 진로 탐색 · 포트폴리오',
    ctaLabel: '고등 배움 보기',
    ctaHref: toPath(PATH.PROG.LEARN_TARGET, { target: 'high' }),
  },
  {
    key: 'youth',
    label: '청년',
    emoji: '🚀',
    badge: '청년 맞춤 추천',
    headline: '프로젝트와 취업 역량을 키우는 실전형 과정',
    keywords: '데이터 분석 · 해커톤 · 포트폴리오',
    ctaLabel: '청년 과정 보기',
    ctaHref: toPath(PATH.PROG.LEARN_TARGET, { target: 'univ' }),
  },
  {
    key: 'worker',
    label: '재직자',
    emoji: '💼',
    badge: '재직자 맞춤 추천',
    headline: '업무에 바로 적용하는 생성형 AI 활용 과정',
    keywords: '업무 자동화 · 생성형 AI · 데이터 활용',
    ctaLabel: '실무 특강 보기',
    ctaHref: PATH.CONT.KNOWLEDGE,
  },
  {
    key: 'public',
    label: '일반인',
    emoji: '🌿',
    badge: '일반인 맞춤 추천',
    headline: '일상에서 쉽고 안전하게 활용하는 생활 AI',
    keywords: 'AI 기초 · 디지털 생활 · 열린 특강',
    ctaLabel: '열린 과정 보기',
    ctaHref: toPath(PATH.PROG.LEARN_TARGET, { target: 'parent' }),
  },
  {
    key: 'teacher',
    label: '교원',
    emoji: '🧑‍🏫',
    badge: '교원 맞춤 추천',
    headline: '수업 혁신과 책임 있는 AI 활용을 위한 교원 연수',
    keywords: 'AI 윤리 · 프롬프트 · 수업 설계',
    ctaLabel: '교원 연수 보기',
    ctaHref: toPath(PATH.PROG.LEARN_TARGET, { target: 'teacher' }),
  },
  {
    key: 'senior',
    label: '시니어',
    emoji: '☀️',
    badge: '시니어 맞춤 추천',
    headline: '천천히 따라 하며 익히는 친절한 디지털 배움',
    keywords: '스마트폰 · 생활 AI · 디지털 안전',
    ctaLabel: '시니어 과정 보기',
    ctaHref: PATH.PROG.ABOUT,
  },
];

/** 홈 하단 「소식 & 일정」 — 성과·공지사항·일정 통합. 기본 뷰는 전체 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 1,
    kind: '공지사항',
    title: '[필독] 연화마당 이용 안내',
    date: '2026.05.20',
    href: toPath(PATH.COMM.NOTICE_DETAIL, { noticeId: 1 }),
  },
  {
    id: 2,
    kind: '일정',
    title: '2026 상반기 성과공유회',
    date: '2026.06.14',
    dday: 12,
    href: PATH.PROG.SCHEDULE,
  },
  {
    id: 3,
    kind: '성과',
    title: 'AI 해커톤 대상 수상 — 동국 SW 융합팀',
    date: '2026.05.18',
    href: toPath(PATH.RSLT.DETAIL, { category: 'best', resultId: 1 }),
  },
  {
    id: 4,
    kind: '공지사항',
    title: '2026 상반기 참여활동 모집 안내',
    date: '2026.05.18',
    href: toPath(PATH.COMM.NOTICE_DETAIL, { noticeId: 2 }),
  },
  {
    id: 5,
    kind: '일정',
    title: '초등 SW 놀이터 1기 개강',
    date: '2026.06.20',
    dday: 18,
    href: PATH.PROG.SCHEDULE,
  },
  {
    id: 6,
    kind: '성과',
    title: '2025 가치확산 성과자료집 발간',
    date: '2026.05.12',
    href: toPath(PATH.RSLT.DETAIL, { category: 'archive', resultId: 2 }),
  },
  {
    id: 7,
    kind: '공지사항',
    title: '가치확산 동아리 신입 부원 모집',
    date: '2026.05.03',
    href: toPath(PATH.COMM.NOTICE_DETAIL, { noticeId: 3 }),
  },
  {
    id: 8,
    kind: '일정',
    title: '교원 AI 윤리 연수 (2차)',
    date: '2026.07.02',
    dday: 30,
    href: PATH.PROG.SCHEDULE,
  },
];
