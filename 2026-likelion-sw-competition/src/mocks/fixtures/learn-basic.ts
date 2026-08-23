/**
 * 수행길 > 배움마당 초·중·고 활동 목업 데이터 (Figma PROG_002-01~03).
 *
 * 대상 허브 공통 섹션(D-day·특강·숏폼·갤러리)과
 * 초등 퀴즈 · 중등 AI 멘토 · 고등 AI 멘토링/포트폴리오 화면이 이 파일을 읽는다.
 * 프로토타입이므로 msw 를 거치지 않고 페이지에서 직접 import 해 useState 로 다룬다.
 */
import { PHOTOS } from '@/constants/images';

// ── 대상 허브 공통 (Figma 41:26049 · 111:20268 · 41:26304) ──────────────

/** 히어로 배너 하단 D-day 카드 3장 */
export interface HubDday {
  id: number;
  dday: number;
  period: string;
  title: string;
}

export const HUB_DDAYS: HubDday[] = [
  { id: 1, dday: 7, period: '2026년 5월 21일 - 5월 24일', title: 'HI-AI 봉사단 활동 신청' },
  { id: 2, dday: 8, period: '2026년 5월 4일', title: '데이터 분석 공모전 마감' },
  { id: 3, dday: 10, period: '2026년 6월 24일', title: '중앙해커톤 신청' },
];

/** 특강 일정 칩 */
export interface HubLecture {
  id: number;
  label: string;
}

export const HUB_LECTURES: HubLecture[] = [
  { id: 1, label: '2026년 1학기 전문가 특강 - 4월 17일 (금)' },
  { id: 2, label: '2026년 1학기 전문가 특강 - 4월 17일 (금)' },
];

/** SW 숏폼 영상 · 활동 갤러리 카드 */
export interface HubContent {
  id: number;
  title: string;
  author: string;
  date: string;
  thumbnailUrl?: string;
}

export const HUB_SHORTFORMS: HubContent[] = [
  {
    id: 1,
    title: '한-독 제조혁신 협력 포럼 스케치',
    author: '동국대학교',
    date: '2026.06.01 14:18',
    thumbnailUrl: PHOTOS.seminar,
  },
  {
    id: 2,
    title: '건학120주년 기념식 성료',
    author: '동국대학교',
    date: '2026.06.01 14:18',
    thumbnailUrl: PHOTOS.mou,
  },
  {
    id: 3,
    title: '2025 봄 학위수여식',
    author: '동국대학교',
    date: '2026.06.01 14:18',
    thumbnailUrl: PHOTOS.lecture,
  },
];

export const HUB_GALLERY: HubContent[] = [
  {
    id: 1,
    title: '남산초등학교 멘토링',
    author: 'HI-SW 봉사단',
    date: '2026.05.15',
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 2,
    title: 'SW 교육원 업무 협약식',
    author: '동국대학교 SW 교육원',
    date: '2025.04.24 14:00',
    thumbnailUrl: PHOTOS.mou,
  },
];

// ── 초등 · 반야와 퀴즈 대결 (Figma 41:26108~26238) ──────────────────────

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  /** 정답 보기 인덱스 (0부터) */
  answerIndex: number;
  /** 정답 공개 후 보여줄 한 줄 해설 */
  explanation: string;
}

export const ELEM_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '컴퓨터가 이해할 수 있는 언어로 명령을 작성하는 것을 무엇이라고 할까요?',
    options: ['프로그래밍', '그림 그리기', '독서하기', '운동하기'],
    answerIndex: 0,
    explanation: '컴퓨터에게 일을 시키는 명령을 작성하는 것을 프로그래밍이라고 해요.',
  },
  {
    id: 2,
    question: '사람처럼 배우고 생각하도록 만든 컴퓨터 기술을 무엇이라고 할까요?',
    options: ['전자레인지', '인공지능(AI)', '텔레비전', '냉장고'],
    answerIndex: 1,
    explanation: '인공지능(AI)은 사람처럼 학습하고 판단하도록 만든 기술이에요.',
  },
  {
    id: 3,
    question: '블록을 끼워 맞추듯 쉽게 코딩할 수 있는 도구는 무엇일까요?',
    options: ['블록코딩', '줄넘기', '색종이 접기', '피아노'],
    answerIndex: 0,
    explanation: '스크래치 같은 블록코딩 도구로 누구나 쉽게 코딩을 시작할 수 있어요.',
  },
  {
    id: 4,
    question: '문제를 해결하는 순서를 차례대로 정리한 것을 무엇이라고 할까요?',
    options: ['알고리즘', '숨은그림찾기', '낙서', '숨바꼭질'],
    answerIndex: 0,
    explanation: '문제를 푸는 순서와 방법을 정리한 것을 알고리즘이라고 해요.',
  },
  {
    id: 5,
    question: '인터넷을 안전하게 사용하는 방법으로 알맞은 것은 무엇일까요?',
    options: [
      '비밀번호를 친구에게 알려주기',
      '모르는 링크를 바로 누르기',
      '개인정보를 함부로 올리지 않기',
      '아무 파일이나 내려받기',
    ],
    answerIndex: 2,
    explanation: '개인정보를 함부로 올리지 않는 것이 안전한 인터넷 사용의 기본이에요.',
  },
];

/** 점수(100점 만점) 구간별 결과 문구 — 높은 점수 구간부터 검사한다 */
export const ELEM_QUIZ_RESULTS: { min: number; message: string }[] = [
  { min: 100, message: '완벽해요! 반야도 깜짝 놀란 SW·AI 박사님이에요!' },
  { min: 80, message: '높은 수준의 지식을 갖고 있어요! 다음엔 100점을 향해!' },
  { min: 40, message: '잘하고 있어요! 반야와 함께 조금만 더 연습해봐요!' },
  { min: 0, message: '괜찮아요! 다시 도전하면 분명 더 잘할 수 있어요!' },
];

// ── 중등 · AI 멘토와 대화 (Figma 111:20268) ─────────────────────────────

/** 키워드 매칭 규칙. 메시지에 keywords 중 하나라도 포함되면 reply 를 돌려준다 */
export interface MentorRule {
  keywords: string[];
  reply: string;
}

export const MIDDLE_MENTOR_GREETING =
  '안녕! 나는 연화마당 AI 멘토 반야야. 진로나 SW·AI 공부에 대해 궁금한 걸 편하게 물어봐!';

export const MIDDLE_MENTOR_SUGGESTIONS = [
  '코딩을 처음 시작하려면 뭘 배워야 해요?',
  'SW 관련 직업에는 뭐가 있어요?',
  'AI는 어떻게 공부하면 좋아요?',
  '수학을 못해도 개발자가 될 수 있나요?',
];

export const MIDDLE_MENTOR_RULES: MentorRule[] = [
  {
    keywords: ['코딩', '프로그래밍', '시작'],
    reply:
      '처음이라면 블록코딩(스크래치·엔트리)으로 감을 잡고, 익숙해지면 파이썬으로 넘어가는 걸 추천해! 연화마당의 배움자료에도 입문 강의가 준비되어 있어.',
  },
  {
    keywords: ['직업', '진로', '개발자'],
    reply:
      'SW 분야에는 웹·앱 개발자, 데이터 분석가, AI 연구원, 게임 개발자, 보안 전문가 등 다양한 직업이 있어. 어떤 걸 만들 때 가장 재미있는지 먼저 찾아보는 게 좋아!',
  },
  {
    keywords: ['AI', 'ai', '인공지능'],
    reply:
      'AI 공부는 ① 파이썬 기초 ② 데이터 다루기 ③ 머신러닝 개념 순서로 차근차근 하면 돼. 중학생이라면 티처블 머신 같은 체험 도구로 시작하는 것도 좋아!',
  },
  {
    keywords: ['수학', '어려워', '못해'],
    reply:
      '걱정하지 마! 시작 단계에서는 수학보다 문제를 순서대로 나눠 생각하는 힘이 더 중요해. 수학은 필요해질 때 그 부분만 채워도 충분해.',
  },
  {
    keywords: ['게임'],
    reply:
      '게임을 좋아한다면 게임을 직접 만들어 보는 게 최고의 공부야! 스크래치나 유니티 입문 강의로 미니 게임부터 만들어 보는 걸 추천해.',
  },
];

export const MIDDLE_MENTOR_FALLBACK =
  '좋은 질문이야! 아직 배우는 중이라 정확한 답을 주긴 어렵지만, 아래 추천 질문을 눌러 보면 도움이 될 거야. 더 자세한 상담은 배움신청의 멘토링 프로그램을 이용해 줘!';

// ── 고등 · AI 멘토링 (Figma 41:26304) ───────────────────────────────────

/** 관심 분야별 학습 로드맵 */
export interface RoadmapField {
  key: string;
  label: string;
  /** 입력 검색 매칭용 키워드 */
  keywords: string[];
  /** 추천 근거 한 줄 */
  summary: string;
  steps: { step: number; title: string; desc: string }[];
}

export const HIGH_ROADMAP_FIELDS: RoadmapField[] = [
  {
    key: 'web',
    label: '웹 개발',
    keywords: ['웹', '홈페이지', '프론트', '백엔드', '사이트'],
    summary: '눈에 보이는 결과물을 빠르게 만들며 포트폴리오를 쌓기 좋은 분야예요.',
    steps: [
      {
        step: 1,
        title: 'HTML·CSS 기초',
        desc: '웹 문서 구조와 스타일을 익히고 자기소개 페이지를 만들어 봐요.',
      },
      {
        step: 2,
        title: '자바스크립트 입문',
        desc: '동작하는 웹을 만들며 프로그래밍 기본기를 다져요.',
      },
      {
        step: 3,
        title: '미니 프로젝트',
        desc: '학교 행사 안내 페이지처럼 작은 주제로 완성 경험을 쌓아요.',
      },
      {
        step: 4,
        title: '포트폴리오 정리',
        desc: '만든 결과물을 정리해 생활기록부·포트폴리오와 연결해요.',
      },
    ],
  },
  {
    key: 'ai',
    label: '인공지능',
    keywords: ['AI', 'ai', '인공지능', '머신러닝', '딥러닝', '챗봇'],
    summary: '데이터로 세상을 읽는 힘을 기르는, 지금 가장 주목받는 분야예요.',
    steps: [
      {
        step: 1,
        title: '파이썬 기초',
        desc: '변수·조건문·반복문 등 프로그래밍 기본 문법을 익혀요.',
      },
      { step: 2, title: '데이터 다루기', desc: '표 데이터를 읽고 정리하며 데이터 감각을 길러요.' },
      { step: 3, title: '머신러닝 개념', desc: '분류·예측 같은 핵심 개념을 체험 도구로 익혀요.' },
      { step: 4, title: 'AI 탐구 보고서', desc: '관심 주제에 AI를 적용해 보고서로 정리해요.' },
    ],
  },
  {
    key: 'data',
    label: '데이터 분석',
    keywords: ['데이터', '분석', '통계', '시각화'],
    summary: '수학·사회 등 교과와 연계하기 좋아 탐구 활동에 유리한 분야예요.',
    steps: [
      {
        step: 1,
        title: '스프레드시트 분석',
        desc: '함수와 차트로 데이터를 정리하는 습관을 들여요.',
      },
      { step: 2, title: '파이썬 데이터 분석', desc: '판다스로 실제 공공데이터를 다뤄 봐요.' },
      {
        step: 3,
        title: '데이터 시각화',
        desc: '그래프로 결과를 설득력 있게 표현하는 법을 배워요.',
      },
      {
        step: 4,
        title: '탐구 프로젝트',
        desc: '우리 학교·동네 데이터를 분석해 결론을 발표해요.',
      },
    ],
  },
  {
    key: 'game',
    label: '게임 개발',
    keywords: ['게임', '유니티', '언리얼'],
    summary: '기획·아트·코딩을 함께 경험할 수 있어 협업 역량을 기르기 좋아요.',
    steps: [
      {
        step: 1,
        title: '게임 기획 기초',
        desc: '재미의 규칙을 분석하고 한 장짜리 기획서를 써 봐요.',
      },
      { step: 2, title: '엔진 입문', desc: '유니티 튜토리얼로 캐릭터를 움직여 봐요.' },
      { step: 3, title: '미니 게임 제작', desc: '점프 게임 같은 작은 게임을 끝까지 완성해요.' },
      { step: 4, title: '팀 프로젝트', desc: '친구들과 역할을 나눠 게임 잼에 도전해요.' },
    ],
  },
];

// ── 고등 · 포트폴리오 (Figma 41:26354 · 41:26268) ───────────────────────

export interface PortfolioItem {
  id: number;
  title: string;
  /** 등록 주체 (카드의 파란 라벨) */
  category: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  comments: number;
  thumbnailUrl?: string;
  body: string;
}

export const HIGH_PORTFOLIOS: PortfolioItem[] = [
  {
    id: 1,
    title: '[24학번 신유민 선배의 포트폴리오 강의]',
    category: 'HI-SW 봉사 동아리',
    author: '김철수',
    date: '2026.05.27 13:54',
    views: 200,
    likes: 200,
    comments: 200,
    body: '소프트웨어학과에 진학한 선배가 고등학교 시절 준비했던 포트폴리오 구성과 면접 경험을 공유합니다. 활동 선정 기준, 산출물 정리 방법, 자기소개서 연결 팁을 단계별로 정리했습니다.',
    thumbnailUrl: PHOTOS.lecture,
  },
  {
    id: 2,
    title: 'HI-SW 청룡초등학교 IT봉사',
    category: 'HI-SW 봉사 동아리',
    author: '이수현',
    date: '2026.05.22',
    views: 152,
    likes: 48,
    comments: 12,
    body: '청룡초등학교에서 진행한 블록코딩 교육봉사 활동 기록입니다. 수업 준비 과정과 아이들이 만든 작품, 활동 소감을 담았습니다.',
    thumbnailUrl: PHOTOS.class,
  },
  {
    id: 3,
    title: '교내 해커톤 대상 수상 프로젝트 회고',
    category: '동아리 활동',
    author: '박지훈',
    date: '2026.05.18',
    views: 310,
    likes: 95,
    comments: 27,
    body: '급식 잔반 줄이기 아이디어로 교내 해커톤에서 대상을 받기까지의 기획·개발 과정을 정리했습니다.',
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 4,
    title: '파이썬 데이터 분석 탐구 보고서',
    category: '교과 연계 탐구',
    author: '최민서',
    date: '2026.05.10',
    views: 98,
    likes: 21,
    comments: 5,
    body: '우리 지역 미세먼지 공공데이터를 분석해 수학 교과 세특과 연계한 탐구 보고서입니다.',
    thumbnailUrl: PHOTOS.hackathon,
  },
  {
    id: 5,
    title: '앱 개발 동아리 1학기 활동 정리',
    category: '동아리 활동',
    author: '강근우',
    date: '2026.04.28',
    views: 187,
    likes: 40,
    comments: 9,
    body: '교내 분실물 찾기 앱을 기획부터 배포까지 진행한 동아리 활동 기록입니다.',
    thumbnailUrl: PHOTOS.lecture,
  },
  {
    id: 6,
    title: 'AI 윤리 토론 대회 참가 후기',
    category: '교내 대회',
    author: '신유민',
    date: '2026.04.15',
    views: 76,
    likes: 18,
    comments: 4,
    body: '생성형 AI와 저작권을 주제로 한 토론 대회 준비 과정과 발표 자료를 공유합니다.',
    thumbnailUrl: PHOTOS.class,
  },
  {
    id: 7,
    title: '진로 연계 SW 캠프 수료 기록',
    category: '대외 활동',
    author: '이하람',
    date: '2026.03.30',
    views: 143,
    likes: 33,
    comments: 8,
    body: '동국대 SW교육원 진로 캠프에서 진행한 팀 프로젝트와 멘토링 내용을 정리했습니다.',
    thumbnailUrl: PHOTOS.mentoring,
  },
  {
    id: 8,
    title: '아두이노 스마트팜 제작기',
    category: '교과 연계 탐구',
    author: '정다은',
    date: '2026.03.12',
    views: 221,
    likes: 57,
    comments: 15,
    body: '생명과학 탐구와 연계해 아두이노로 소형 스마트팜을 제작한 과정을 기록했습니다.',
    thumbnailUrl: PHOTOS.hackathon,
  },
];
