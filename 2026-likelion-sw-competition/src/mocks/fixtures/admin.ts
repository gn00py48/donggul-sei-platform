import { PATH } from '@/routes/paths';

/**
 * 운영관리(관리자) 화면 목업 데이터.
 * msw 를 거치지 않고 페이지에서 직접 import 해 useState 초기값으로 쓴다.
 */

/** 게시물 수정 화면의 대상 유형 (Figma ADMN_004-02 계열 3종) */
export type AdminPostType = 'notice' | 'content' | 'story';

export interface AdminPost {
  id: number;
  type: AdminPostType;
  /** 게시판 라벨 (수정 진입 목록의 배지) */
  board: string;
  title: string;
  author: string;
  createdAt: string;
  body: string;
  /** 취업 수기 상단 한 줄 스펙 (학과 / 학점 / 어학 …) */
  spec?: string;
  /** 본문 하단 참고 링크 */
  link?: string;
  /** 대표 이미지 (없으면 Thumbnail 플레이스홀더) */
  image?: string;
  /** 플레이스홀더에 표시할 문구 */
  imageLabel?: string;
  /** 첨부 파일명 (공지) */
  attachment?: string;
  /** 이전글·다음글 제목 (공지 하단 내비게이션) */
  prevTitle?: string;
  nextTitle?: string;
  /** 조회·공감·댓글 수 (취업 수기 하단) */
  stats?: { views: number; likes: number; comments: number };
  /** 수정 완료 모달 문구 — Figma 유형별로 다르다 */
  doneMessage: string;
  /** 「목록」 버튼이 이동할 경로 */
  listPath: string;
}

/**
 * ADMN_004-02 · 게시물 수정 대상 목업.
 * Figma 공지(41:25511) · 콘텐츠(41:25478) · 취업 수기(41:24670) 시안의 본문을 그대로 옮겼다.
 */
export const ADMIN_POSTS: AdminPost[] = [
  {
    id: 1,
    type: 'notice',
    board: '보리마당 · 공지사항',
    title: 'SW 교육 장학생 모집 ~ 6/5',
    author: '김철수',
    createdAt: '2026.04.18 13:54',
    body: '2026년 SW 교육 장학생을 모집합니다. 6월 5일 자정 마감이오니, 첨부 파일 확인하시어 제출해주시기 바랍니다.',
    imageLabel: '공지 이미지',
    attachment: '교육 장학생 지원서 양식.hwp',
    prevTitle: '이전글 제목',
    nextTitle: '다음글 제목',
    doneMessage: '공지 수정이 완료되었습니다.',
    listPath: PATH.COMM.NOTICE,
  },
  {
    id: 2,
    type: 'content',
    board: '공덕나눔 · 행사스케치',
    title: '멋쟁이사자처럼 중앙 해커톤 참여 현장',
    author: '멋쟁이사자처럼',
    createdAt: '2026.05.27 13:54',
    body: '동국대학교의 멋쟁이사자처럼 강근우 외 45명이 2025년 멋쟁이 사자처럼 중앙 해커톤에 참여했습니다.\n중앙 해커톤은 1박 2일간 하나의 서비스를 만드는 활동입니다.',
    imageLabel: '행사 스케치',
    doneMessage: '콘텐츠 수정이 완료되었습니다.',
    listPath: PATH.CONT.SKETCH,
  },
  {
    id: 3,
    type: 'story',
    board: '수행길 · 배움마당 · 취업 수기',
    title: '2025 현대차 합격 수기',
    author: '김철수',
    createdAt: '2026.05.27 13:54',
    spec: '기계공학과 / 학점 3.67/4.5 / 토익스피킹: 140/IH / 한국사검정시험: 중급, 기타: ADsP',
    body: '[데이터 분석 역량] 학부연구로 약 15개월 동안 측정된 실내 이산화탄소 농도 데이터와 공간 운영 및 기상 조건 정보를 활용하여, PINN과 RNN 기반의 모델링 기법을 통해 일반적인 조건에서 미세먼지와 실내 이산화탄소 농도를 예측하는 방법을 학습했습니다. 이렇게 배웠던 지식을 적용하기 위해 창문·문 개폐 상태에 따른 CO₂ 발생량을 고려한 미분방정식 기반 모델을 설계하고 Differential Evolution을 활용해 파라미터를 추정하는 방식으로 접근했습니다. 이 과정에서 수집 데이터 중 창문과 문의 개폐 여부를 주요 변수로 설정하여 네 가지 조건으로 구분하고 각 경우에 대한 환기율을 추정했으며, scipy의 differential evolution과 odeint를 활용해 최적화를 수행했습니다. 그 결과 도출된 네 가지 환기율은 선행 연구의 환기율 Box plot의 IQR 범위 내에 포함되었고, MAE 78.39 ppm 수준의 오차를 보였습니다. 이는 실제 데이터의 변화 추이를 안정적으로 반영했습니다.\n또한 실험통계학을 수강하며 표본추출, 가설검정, 회귀분석 등의 개념 학습과 실습으로 데이터 분석 역량을 쌓았습니다',
    link: '대학생 대외활동 공모전 채용 사이트 링커리어 https://linkareer.com/',
    stats: { views: 200, likes: 200, comments: 200 },
    doneMessage: '글 수정이 완료되었습니다.',
    listPath: PATH.PROG.LEARN,
  },
];

/* ── ADMN_005 · 성과 대시보드 목업 (시안 없음 · 기능정의서 기준) ── */

export interface AdminSummaryItem {
  label: string;
  value: string;
  unit: string;
  to: string;
  urgent?: boolean;
}

export const ADMIN_SUMMARY: AdminSummaryItem[] = [
  { label: '누적 신청 건수', value: '128', unit: '건', to: PATH.ADMN.PROGRAM },
  { label: '승인 대기 게시물', value: '3', unit: '건', to: PATH.ADMN.APPROVAL, urgent: true },
  { label: '답변 대기 문의', value: '2', unit: '건', to: PATH.ADMN.INQUIRY, urgent: true },
  { label: '등록 콘텐츠', value: '64', unit: '건', to: PATH.CONT.LEARN },
];

export interface AdminProgramStat {
  label: string;
  value: number;
  ratio: number;
}

export const ADMIN_PROGRAM_STATS: AdminProgramStat[] = [
  { label: '모집중', value: 4, ratio: 44 },
  { label: '접수예정', value: 1, ratio: 11 },
  { label: '진행중', value: 1, ratio: 11 },
  { label: '종료', value: 3, ratio: 34 },
];

export interface AdminFeedItem {
  type: string;
  title: string;
  at: string;
  to: string;
}

export const ADMIN_RECENT_FEED: AdminFeedItem[] = [
  {
    type: '승인 요청',
    title: '중앙 해커톤 행사 사진 등록 요청',
    at: '2026.05.18 11:00',
    to: PATH.ADMN.APPROVAL,
  },
  {
    type: '문의 접수',
    title: '동아리 활동 사진 등록 절차 문의',
    at: '2026.05.18 11:00',
    to: PATH.ADMN.INQUIRY,
  },
  {
    type: '신청 접수',
    title: '초등 SW 놀이터 신청 12건',
    at: '2026.05.17 18:30',
    to: PATH.ADMN.PROGRAM,
  },
  {
    type: '승인 완료',
    title: '아이디어톤 팀별 발표 사진',
    at: '2026.05.12 13:05',
    to: PATH.ADMN.APPROVAL,
  },
];
