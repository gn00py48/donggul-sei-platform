/**
 * PROG_002-04~06 · 수행길 > 배움마당 대학생·교원·학부모 활동 목업 데이터.
 *
 * 대학생(토론 공간·취업 수기·이력서 첨삭), 교원(AI 윤리교육·프롬프트 공유),
 * 학부모(키오스크 연습·AI 명상) 화면이 이 파일 하나를 직접 import 해 쓴다.
 * msw handlers 를 거치지 않는 프런트 전용 목업이다.
 */

// ─────────────────────────── 대학생 · 토론 공간 (PROG_002-04) ───────────────────────────

export type ForumPostType = '커뮤니티' | '팀원모집';
export type ForumRecruitStatus = '모집중' | '모집완료';

/** 팀원 모집글에만 붙는 모집 정보 블록 */
export interface ForumRecruitInfo {
  /** 모집 인원 (명) */
  capacity: number;
  status: ForumRecruitStatus;
  /** 모집 기간 표기 */
  period: string;
  /** 마감까지 남은 일수. 모집완료면 없음 */
  dday?: number;
  /** 모집 역할 */
  roles: string;
  contact: string;
}

export interface ForumPost {
  id: number;
  type: ForumPostType;
  /** 유형 접두어([커뮤니티] 등)를 뺀 제목. 공지는 제목에 자체 말머리를 포함 */
  title: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  commentCount: number;
  body: string;
  /** 상단 고정 공지 여부 */
  pinned?: boolean;
  hasFile?: boolean;
  recruit?: ForumRecruitInfo;
}

export const FORUM_POSTS: ForumPost[] = [
  {
    id: 1001,
    type: '커뮤니티',
    title: '[필독] 건전한 커뮤니티를 위한 규칙',
    author: 'SW교육원',
    date: '2026.05.18',
    views: 812,
    likes: 24,
    commentCount: 0,
    body: '토론 공간은 대학생 여러분이 자유롭게 의견을 나누는 곳입니다.\n서로를 존중하는 언어를 사용해 주시고, 광고성 게시글은 예고 없이 삭제될 수 있습니다.',
    pinned: true,
    hasFile: true,
  },
  {
    id: 1002,
    type: '커뮤니티',
    title: '[모집완료 관련 안내] 열람 불가합니다',
    author: 'SW교육원',
    date: '2026.05.18',
    views: 655,
    likes: 11,
    commentCount: 0,
    body: '모집이 완료된 팀원 모집글은 개인정보 보호를 위해 상세 열람이 제한될 수 있습니다.\n모집 상태는 목록의 배지로 확인해 주세요.',
    pinned: true,
    hasFile: true,
  },
  {
    id: 109,
    type: '커뮤니티',
    title: 'SW 교육원 사이트 활용 방법 공유드립니다.',
    author: '김철수',
    date: '2026.05.18',
    views: 200,
    likes: 200,
    commentCount: 200,
    body: '신입생 분들을 위해 SW 교육원 사이트를 200% 활용하는 방법을 정리했습니다.\n첨부파일 참고해 주세요!',
    hasFile: true,
  },
  {
    id: 108,
    type: '팀원모집',
    title: '공공데이터분석 공모전 팀원 모집합니다',
    author: '김철수',
    date: '2026.05.18',
    views: 154,
    likes: 32,
    commentCount: 12,
    body: '공공데이터 분석 공모전 함께 나갈 팀원을 모집합니다.\n데이터 전처리와 시각화에 관심 있는 분이면 환영입니다.',
    recruit: {
      capacity: 2,
      status: '모집중',
      period: '2026.05.18 ~ 2026.05.21',
      dday: 3,
      roles: '데이터 분석 1명 · 시각화 1명',
      contact: 'open.kakao.com/o/publicdata',
    },
  },
  {
    id: 107,
    type: '팀원모집',
    title: '금융데이터분석 공모전 팀원 모집합니다',
    author: '이보리',
    date: '2026.05.18',
    views: 141,
    likes: 27,
    commentCount: 9,
    body: '금융데이터 분석 공모전 팀원을 찾습니다.\n통계 모델링 경험이 있으면 좋지만 열정만 있어도 충분합니다.',
    recruit: {
      capacity: 3,
      status: '모집중',
      period: '2026.05.18 ~ 2026.05.21',
      dday: 3,
      roles: '모델링 2명 · 발표 1명',
      contact: 'open.kakao.com/o/findata',
    },
  },
  {
    id: 106,
    type: '커뮤니티',
    title: '학교에 와이파이 비밀번호 공유합니다!!',
    author: '박연화',
    date: '2026.05.18',
    views: 320,
    likes: 88,
    commentCount: 45,
    body: '정보문화관 P306호 근처 와이파이 정보 공유합니다.\n자세한 내용은 첨부파일을 확인해 주세요.',
    hasFile: true,
  },
  {
    id: 105,
    type: '커뮤니티',
    title: '아 SW 취업하고 싶다.',
    author: '김철수',
    date: '2026.05.27',
    views: 200,
    likes: 200,
    commentCount: 200,
    body: '요즘 취업은 왜이리 힘들까요? 이야기 나눠요...',
  },
  {
    id: 104,
    type: '팀원모집',
    title: '데이터 분석 공모전 팀원 구해요',
    author: '김철수',
    date: '2026.05.27',
    views: 200,
    likes: 200,
    commentCount: 200,
    body: '데이터 분석 공모전 함께 나갈 팀원 1명 구합니다.\n010-0000-0000 연락주세요.',
    recruit: {
      capacity: 1,
      status: '모집중',
      period: '2026.05.27 ~ 2026.06.03',
      dday: 7,
      roles: '데이터 분석 1명',
      contact: '010-0000-0000',
    },
  },
  {
    id: 103,
    type: '팀원모집',
    title: '중앙해커톤 기획 팀원 모집 (마감)',
    author: '최지혜',
    date: '2026.05.12',
    views: 421,
    likes: 54,
    commentCount: 31,
    body: '중앙해커톤에 함께 나갈 기획 팀원을 모집했습니다.\n좋은 분들과 팀이 완성되어 모집을 마감합니다. 감사합니다!',
    recruit: {
      capacity: 2,
      status: '모집완료',
      period: '2026.05.05 ~ 2026.05.12',
      roles: '서비스 기획 2명',
      contact: '모집 완료',
    },
  },
  {
    id: 102,
    type: '커뮤니티',
    title: '전공 스터디 후기 남깁니다',
    author: '정다운',
    date: '2026.05.10',
    views: 187,
    likes: 41,
    commentCount: 18,
    body: '한 학기 동안 알고리즘 스터디를 운영한 후기입니다.\n다음 학기에 스터디를 계획하는 분들께 도움이 되면 좋겠습니다.',
  },
];

// ─────────────────────────── 대학생 · 취업 수기 (PROG_002-04a/04b) ───────────────────────────

/** 준비 과정 타임라인 한 단계 */
export interface CareerTimelineStep {
  period: string;
  title: string;
  desc: string;
}

export interface CareerStory {
  id: number;
  title: string;
  /** 카드에 배지로 노출할 직무 */
  job: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  commentCount: number;
  /** 학과·학점·어학 등 스펙 요약 한 줄 */
  spec: string;
  /** 본문 문단 목록 */
  body: string[];
  /** 참고 링크 안내 문구 */
  link?: string;
  timeline: CareerTimelineStep[];
}

export const CAREER_STORIES: CareerStory[] = [
  {
    id: 1,
    title: '2025 현대차 합격 수기',
    job: '데이터 분석',
    author: '김철수',
    date: '2026.05.27',
    views: 200,
    likes: 200,
    commentCount: 200,
    spec: '기계공학과 / 학점 3.67/4.5 / 토익스피킹: 140/IH / 한국사검정시험: 중급, 기타: ADsP',
    body: [
      '[데이터 분석 역량] 학부연구로 약 15개월 동안 측정된 실내 이산화탄소 농도 데이터와 공간 운영 및 기상 조건 정보를 활용하여, PINN과 RNN 기반의 모델링 기법을 통해 일반적인 조건에서 미세먼지와 실내 이산화탄소 농도를 예측하는 방법을 학습했습니다. 이렇게 배웠던 지식을 적용하기 위해 창문·문 개폐 상태에 따른 CO₂ 발생량을 고려한 미분방정식 기반 모델을 설계하고 Differential Evolution을 활용해 파라미터를 추정하는 방식으로 접근했습니다. 이 과정에서 수집 데이터 중 창문과 문의 개폐 여부를 주요 변수로 설정하여 네 가지 조건으로 구분하고 각 경우에 대한 환기율을 추정했으며, scipy의 differential evolution과 odeint를 활용해 최적화를 수행했습니다. 그 결과 도출된 네 가지 환기율은 선행 연구의 환기율 Box plot의 IQR 범위 내에 포함되었고, MAE 78.39 ppm 수준의 오차를 보였습니다. 이는 실제 데이터의 변화 추이를 안정적으로 반영했습니다.',
      '또한 실험통계학을 수강하며 표본추출, 가설검정, 회귀분석 등의 개념 학습과 실습으로 데이터 분석 역량을 쌓았습니다',
    ],
    link: '대학생 대외활동 공모전 채용 사이트 링커리어 https://linkareer.com/',
    timeline: [
      {
        period: '3학년 1학기',
        title: '기초 역량 다지기',
        desc: '실험통계학·수치해석 수강, 파이썬 데이터 분석 스택(pandas·scipy) 학습',
      },
      {
        period: '3학년 2학기 ~ 4학년 1학기',
        title: '학부연구 프로젝트',
        desc: '15개월간 실내 CO₂ 농도 예측 모델링 연구, ADsP 자격 취득',
      },
      {
        period: '4학년 여름방학',
        title: '서류·자소서 준비',
        desc: '직무 중심으로 경험 정리, 링커리어 합격 자소서 스터디 참여',
      },
      {
        period: '4학년 2학기',
        title: '면접 전형',
        desc: '연구 경험 기반 기술 면접 대비, 모의면접 3회 후 최종 합격',
      },
    ],
  },
  {
    id: 2,
    title: '2025 우리은행 하반기 서류 합격 / IT직무',
    job: 'IT·금융',
    author: '이보리',
    date: '2026.05.18',
    views: 154,
    likes: 87,
    commentCount: 23,
    spec: '컴퓨터공학과 / 학점 3.9/4.5 / 토익 905 / 정보처리기사, SQLD',
    body: [
      '금융권 IT직무는 안정적인 시스템 운영 경험을 중요하게 봅니다. 교내 서비스 운영 동아리에서 장애 대응 프로세스를 만들었던 경험을 자소서의 중심에 두었습니다.',
      '전공 지식은 데이터베이스와 네트워크 위주로 정리했고, SQLD 자격증이 서류에서 좋은 신호가 되었다고 생각합니다.',
    ],
    timeline: [
      {
        period: '3학년',
        title: '전공·자격증 준비',
        desc: '정보처리기사·SQLD 취득, 데이터베이스 과목 집중 수강',
      },
      {
        period: '4학년 1학기',
        title: '운영 경험 쌓기',
        desc: '교내 서비스 운영 동아리에서 배포·장애 대응 담당',
      },
      {
        period: '4학년 2학기',
        title: '서류 전형',
        desc: '금융권 공통 자소서 문항 정리, 첨삭 3회 후 서류 합격',
      },
    ],
  },
  {
    id: 3,
    title: '2025 카카오모빌리티 상반기 최종 합격 수기',
    job: '백엔드 개발',
    author: '박연화',
    date: '2026.05.18',
    views: 320,
    likes: 145,
    commentCount: 41,
    spec: '멀티미디어공학과 / 학점 3.5/4.5 / 오픽 IH / 부스트캠프 수료',
    body: [
      '코딩테스트 준비가 절반이었습니다. 하루 두 문제씩 6개월을 유지했고, 스터디에서 서로 풀이를 리뷰한 것이 큰 도움이 되었습니다.',
      '면접에서는 프로젝트에서 왜 그 기술을 선택했는지를 깊게 물어봅니다. 선택의 근거를 말로 설명하는 연습을 꼭 해보세요.',
    ],
    timeline: [
      {
        period: '휴학 기간',
        title: '부스트캠프 수료',
        desc: '웹 백엔드 과정 수료, 팀 프로젝트 2회 진행',
      },
      {
        period: '복학 후 1학기',
        title: '코딩테스트 준비',
        desc: '하루 2문제 알고리즘 스터디 6개월 유지',
      },
      {
        period: '4학년 1학기',
        title: '서류·면접 전형',
        desc: '기술 선택 근거 중심으로 프로젝트 회고 정리, 최종 합격',
      },
    ],
  },
  {
    id: 4,
    title: '2024 SK하이닉스 반도체직무 최종 합격 수기',
    job: '반도체',
    author: '정다운',
    date: '2026.05.18',
    views: 275,
    likes: 132,
    commentCount: 37,
    spec: '전자전기공학부 / 학점 4.0/4.5 / 토익 850 / 반도체 공정 실습 수료',
    body: [
      '반도체 직무는 공정 이해도가 핵심입니다. 학부 수업만으로는 부족해 방학 중 공정 실습 프로그램에 참여했습니다.',
      '직무 면접에서는 8대 공정을 흐름으로 설명할 수 있는지, 그리고 데이터 기반으로 문제를 해결한 경험이 있는지를 확인했습니다.',
    ],
    timeline: [
      {
        period: '3학년 겨울방학',
        title: '공정 실습',
        desc: '반도체 공정 실습 프로그램 수료, 8대 공정 정리 노트 작성',
      },
      {
        period: '4학년 1학기',
        title: '직무 분석',
        desc: '현직자 멘토링으로 직무 이해도 향상, 자소서 초안 작성',
      },
      {
        period: '4학년 2학기',
        title: '전형 진행',
        desc: '인적성·직무 면접 대비 스터디, 최종 합격',
      },
    ],
  },
  {
    id: 5,
    title: '2025 현대차 상반기 서류 합격 자소서',
    job: '데이터 분석',
    author: '최지혜',
    date: '2026.05.18',
    views: 198,
    likes: 76,
    commentCount: 15,
    spec: '산업시스템공학과 / 학점 3.8/4.5 / 토익 880 / 빅데이터분석기사',
    body: [
      '자소서에는 숫자를 담으려고 노력했습니다. "개선했다"가 아니라 "불량률을 12% 낮췄다"처럼 정량 성과로 문장을 끝냈습니다.',
      '문항마다 두괄식으로 결론을 먼저 쓰고, 경험은 STAR 구조로 정리했습니다.',
    ],
    timeline: [
      {
        period: '4학년 1학기',
        title: '경험 정리',
        desc: '프로젝트·대외활동을 STAR 구조로 문서화',
      },
      {
        period: '지원 직전',
        title: '자소서 작성',
        desc: '정량 성과 중심 퇴고 5회, 서류 합격',
      },
    ],
  },
  {
    id: 6,
    title: '2026년 상반기 최종 합격 수기 모음',
    job: '종합',
    author: 'SW교육원',
    date: '2026.05.18',
    views: 512,
    likes: 210,
    commentCount: 58,
    spec: 'SW교육원 취업지원 프로그램 참여자 수기 모음집',
    body: [
      '2026년 상반기 취업지원 프로그램 참여자들의 합격 수기를 모았습니다.',
      '직무별 준비 전략과 일정 관리를 한눈에 비교해 볼 수 있습니다.',
    ],
    timeline: [
      {
        period: '연중',
        title: '취업지원 프로그램',
        desc: '이력서 첨삭·모의면접·현직자 멘토링 상시 운영',
      },
    ],
  },
];

// ─────────────────────────── 대학생 · 이력서 첨삭 (PROG_002-04 탭 · 신규 설계) ───────────────────────────

/** 희망 직무 선택지 (Figma 41:24881 이력서/포트폴리오 첨삭 화면의 셀렉트 기준) */
export const RESUME_JOBS = [
  '프론트엔드 개발',
  '백엔드 개발',
  '데이터 분석',
  'AI·머신러닝',
  '서비스 기획',
] as const;

export type ResumeJob = (typeof RESUME_JOBS)[number];

export type ResumeSeverity = '중요' | '권장' | '참고';

/** 항목별 개선 제안 카드 한 장 */
export interface ResumeFeedbackItem {
  /** 점검 항목명 */
  section: string;
  severity: ResumeSeverity;
  /** 발견한 문제 */
  finding: string;
  /** 개선 제안 */
  suggestion: string;
}

export interface ResumeReviewResult {
  /** 100점 만점 완성도 점수 */
  score: number;
  /** 종합 코멘트 */
  summary: string;
  items: ResumeFeedbackItem[];
}

/** 직무별 핵심 키워드 — 본문에 몇 개나 등장하는지로 직무 적합도를 점검한다 */
const JOB_KEYWORDS: Record<ResumeJob, string[]> = {
  '프론트엔드 개발': ['React', '리액트', 'TypeScript', '타입스크립트', 'UI', '컴포넌트', '웹'],
  '백엔드 개발': ['서버', 'API', '데이터베이스', 'DB', 'Spring', 'Node', '배포'],
  '데이터 분석': ['데이터', '분석', 'SQL', '파이썬', 'Python', '시각화', '통계'],
  'AI·머신러닝': ['모델', '학습', '딥러닝', '머신러닝', 'AI', '데이터셋', '성능'],
  '서비스 기획': ['기획', '사용자', '리서치', '지표', '개선', '요구사항', '서비스'],
};

/**
 * 규칙 기반 목업 첨삭. 실제 AI 호출 없이
 * 분량·정량 성과·직무 키워드·프로젝트/협업 경험·문장 길이를 점검한다.
 */
export const reviewResume = (text: string, job: ResumeJob): ResumeReviewResult => {
  const items: ResumeFeedbackItem[] = [];
  let score = 100;

  // 1) 분량 점검
  if (text.length < 300) {
    score -= 20;
    items.push({
      section: '분량',
      severity: '중요',
      finding: `본문이 ${text.length}자로 짧아 경험을 충분히 보여주기 어렵습니다.`,
      suggestion: '핵심 경험 2~3개를 골라 상황-행동-결과 구조로 500자 이상 서술해 보세요.',
    });
  }

  // 2) 정량 성과 점검
  if (!/\d/.test(text)) {
    score -= 20;
    items.push({
      section: '정량 성과',
      severity: '중요',
      finding: '숫자로 표현된 성과가 없습니다.',
      suggestion:
        '"개선했다" 대신 "응답 속도를 30% 단축했다"처럼 수치로 성과를 마무리해 보세요.',
    });
  }

  // 3) 직무 키워드 점검
  const keywords = JOB_KEYWORDS[job];
  const matched = keywords.filter((keyword) => text.toLowerCase().includes(keyword.toLowerCase()));
  if (matched.length < 2) {
    score -= 15;
    items.push({
      section: '직무 적합도',
      severity: '중요',
      finding: `${job} 직무 관련 키워드가 ${matched.length}개뿐입니다.`,
      suggestion: `${keywords.slice(0, 4).join(', ')} 등 직무 핵심 역량이 드러나는 경험을 추가해 보세요.`,
    });
  } else {
    items.push({
      section: '직무 적합도',
      severity: '참고',
      finding: `${matched.join(', ')} 등 직무 키워드가 잘 드러납니다.`,
      suggestion: '각 키워드가 실제 경험(프로젝트·수업·활동)과 연결되는지 한 번 더 확인해 보세요.',
    });
  }

  // 4) 프로젝트 경험 점검
  if (!text.includes('프로젝트')) {
    score -= 10;
    items.push({
      section: '프로젝트 경험',
      severity: '권장',
      finding: '프로젝트 경험 언급이 보이지 않습니다.',
      suggestion: '수업 과제나 개인 프로젝트라도 맡은 역할과 결과를 중심으로 소개해 보세요.',
    });
  }

  // 5) 협업 경험 점검
  if (!/협업|팀|동료/.test(text)) {
    score -= 10;
    items.push({
      section: '협업 경험',
      severity: '권장',
      finding: '협업·팀 경험이 드러나지 않습니다.',
      suggestion: '갈등을 조율하거나 역할을 나눠 목표를 달성한 팀 경험을 한 단락 추가해 보세요.',
    });
  }

  // 6) 문장 길이 점검 — 문장 평균 90자를 넘으면 가독성 경고
  const sentences = text.split(/[.!?\n]/).filter((sentence) => sentence.trim().length > 0);
  const avgLength = sentences.length > 0 ? Math.round(text.length / sentences.length) : text.length;
  if (avgLength > 90) {
    score -= 5;
    items.push({
      section: '가독성',
      severity: '참고',
      finding: `문장이 평균 ${avgLength}자로 깁니다.`,
      suggestion: '한 문장에 하나의 메시지만 담아 60자 안팎으로 끊어 써보세요.',
    });
  }

  score = Math.max(40, score);
  const summary =
    score >= 90
      ? '완성도가 높은 이력서입니다. 아래 제안만 반영하면 바로 제출해도 좋겠어요.'
      : score >= 70
        ? '뼈대는 잘 갖춰졌습니다. 중요 표시 항목부터 보완하면 설득력이 크게 올라갑니다.'
        : '핵심 경험이 잘 드러나도록 구조부터 다듬어 보세요. 아래 제안을 순서대로 반영해 보길 권합니다.';

  return { score, summary, items };
};

// ─────────────────────────── 교원 · AI 윤리교육 (PROG_002-05/05a) ───────────────────────────

export interface EthicsComment {
  id: number;
  author: string;
  /** 소속 표기 */
  affiliation: string;
  text: string;
  date: string;
  likes: number;
}

export interface EthicsPost {
  id: number;
  title: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  body: string;
  /** 첨부 수업 자료 파일명 — 상세의 다운로드 버튼이 그대로 쓴다 */
  fileName: string;
  comments: EthicsComment[];
}

export const ETHICS_POSTS: EthicsPost[] = [
  {
    id: 1,
    title: '인간 중심의 AI',
    author: '권진아',
    date: '2026.06.01 14:32',
    views: 200,
    likes: 200,
    body: '모두가 인간 중심의 AI에 대해 생각해볼 수 있었으면 좋겠습니다',
    fileName: '인간 중심의 AI 수업안.txt',
    comments: [
      {
        id: 1,
        author: '김미영',
        affiliation: '컴퓨터 AI학부',
        text: '생각해보게 되는 강의네요',
        date: '2026.05.29 19:41',
        likes: 200,
      },
      {
        id: 2,
        author: '김미영',
        affiliation: '컴퓨터 AI학부',
        text: '좋은 강의 갑사합니다.',
        date: '2026.05.29 19:41',
        likes: 200,
      },
    ],
  },
  {
    id: 2,
    title: '지속 가능성과 환경 보호',
    author: '윤주호',
    date: '2026.04.17 10:32',
    views: 178,
    likes: 96,
    body: 'AI 학습에 드는 에너지와 환경 비용을 수업에서 어떻게 다룰지 함께 고민해 보면 좋겠습니다.',
    fileName: '지속 가능성 수업안.txt',
    comments: [
      {
        id: 1,
        author: '박선생',
        affiliation: '초등 담임',
        text: '환경 교과와 연계해 수업했는데 반응이 좋았습니다.',
        date: '2026.04.20 09:12',
        likes: 34,
      },
    ],
  },
  {
    id: 3,
    title: '공정성과 편향 없는 AI',
    author: '권진아',
    date: '2026.03.28 16:05',
    views: 143,
    likes: 71,
    body: '추천 알고리즘의 편향 사례로 시작하는 공정성 수업 자료입니다. 토론 질문지를 포함했습니다.',
    fileName: 'AI 공정성 토론 질문지.txt',
    comments: [],
  },
  {
    id: 4,
    title: '개인정보 보호와 데이터 윤리',
    author: '윤주호',
    date: '2026.03.10 11:20',
    views: 165,
    likes: 82,
    body: '학생들이 일상에서 만나는 데이터 수집 사례로 개인정보 보호를 가르치는 교안입니다.',
    fileName: '데이터 윤리 교안.txt',
    comments: [],
  },
];

// ─────────────────────────── 교원 · 프롬프트 공유 (PROG_002-05b/05c) ───────────────────────────

export interface PromptPost {
  id: number;
  title: string;
  author: string;
  date: string;
  views: number;
  body: string;
  /** 첨부 프롬프트 파일명 */
  fileName: string;
  /** 「바로보기」로 펼쳐 보여줄 프롬프트 원문 */
  promptText: string;
}

export const PROMPT_POSTS: PromptPost[] = [
  {
    id: 1,
    title: '엑셀 편리한 프롬포트 공유',
    author: '윤주호',
    date: '2026.04.17 10:32',
    views: 231,
    body: '성적 처리에 자주 쓰는 엑셀 함수 프롬프트를 모았습니다.\n수식 설명까지 같이 받아볼 수 있어요.',
    fileName: '엑셀 프롬프트.txt',
    promptText:
      '너는 엑셀 전문가야. 다음 표 구조를 보고 [원하는 결과]를 얻는 수식을 제안해 줘.\n수식과 함께 각 인자의 의미를 한 줄씩 설명해 줘.\n표 구조: (여기에 열 이름 붙여넣기)\n원하는 결과: (여기에 목표 작성)',
  },
  {
    id: 2,
    title: '사유서 프롬포트 공유',
    author: '윤주호',
    date: '2026.04.18 13:54',
    views: 187,
    body: '저희 팀에서 사용하는 사유서 프롬프트 공유합니다.\n도움이 되면 좋겠습니다!',
    fileName: '사유서 프롬프트.txt',
    promptText:
      '너는 학교 행정 문서 작성을 돕는 조수야. 아래 상황을 바탕으로 정중한 사유서 초안을 작성해 줘.\n- 대상: (예: 학부모 안내)\n- 상황: (사유 요약)\n- 분량: 300자 내외, 공손한 문어체',
  },
  {
    id: 3,
    title: 'PPT 제작 프롬포트 공유',
    author: '윤주호',
    date: '2026.04.17 10:32',
    views: 254,
    body: '수업 자료 PPT 개요를 빠르게 잡아주는 프롬프트입니다.\n차시별 슬라이드 구성까지 제안받을 수 있어요.',
    fileName: 'PPT 프롬프트.txt',
    promptText:
      '너는 교육 자료 디자이너야. 아래 수업 주제로 10장짜리 PPT 개요를 만들어 줘.\n슬라이드마다 제목·핵심 메시지·추천 시각 자료를 표로 정리해 줘.\n수업 주제: (여기에 주제 작성) / 대상 학년: (학년)',
  },
  {
    id: 4,
    title: '재무 프롬포트 공유',
    author: '윤주호',
    date: '2026.04.17 10:32',
    views: 142,
    body: '학교 예산·정산 업무에 쓰는 프롬프트입니다.\n지출 내역 정리 양식을 자동으로 잡아줍니다.',
    fileName: '재무 프롬프트.txt',
    promptText:
      '너는 회계 보조원이야. 아래 지출 내역을 항목별로 분류하고 합계를 계산해 표로 정리해 줘.\n분류 기준: 운영비/교육비/기타. 이상 지출이 의심되는 항목은 따로 표시해 줘.\n지출 내역: (여기에 붙여넣기)',
  },
];

// ─────────────────────────── 학부모 · 키오스크 연습 (PROG_002-06/06a~d) ───────────────────────────

/** 난이도 선택지 (Figma 41:24218 도입 화면) */
export interface KioskLevel {
  key: 'basic' | 'easy' | 'medium';
  label: '기초' | '초급' | '중급';
  desc: string;
}

/** 3항 고정 — 페이지에서 KIOSK_LEVELS[1](초급)을 기본값으로 쓰므로 튜플로 선언한다 */
export const KIOSK_LEVELS: [KioskLevel, KioskLevel, KioskLevel] = [
  {
    key: 'basic',
    label: '기초',
    desc: '화면을 천천히 눌러보며 키오스크와 친해져요!\n마스코트가 버튼 하나하나 함께 짚어드려요.',
  },
  {
    key: 'easy',
    label: '초급',
    desc: '기본적인 주문 과정을 차근차근 연습해요!\n음식 선택부터 결제까지 쉽게 따라해보세요.',
  },
  {
    key: 'medium',
    label: '중급',
    desc: '옵션 변경과 할인 적용까지 스스로 해봐요!\n실제 매장처럼 안내를 줄이고 연습해요.',
  },
];

/** 연습 목표 (Figma 단계 화면 공통 목표 배너) */
export const KIOSK_GOAL = '김밥과 라면 주문하기';

/** 시작 화면의 서비스 버튼 4종 (Figma 41:24268 키오스크 목업) */
export interface KioskService {
  key: string;
  label: string;
  desc: string;
  icon: string;
  /** 목표(주문하기)에 해당하는 버튼인지 */
  correct?: boolean;
}

export const KIOSK_SERVICES: KioskService[] = [
  { key: 'order', label: '주문하기', desc: '원하시는 상품을 주문해 보세요', icon: '🛍️', correct: true },
  { key: 'reserve', label: '예약 / 접수', desc: '예약 및 대기 접수를 진행해 보세요', icon: '📅' },
  { key: 'store', label: '매장 안내', desc: '매장 정보와 위치를 확인해 보세요', icon: '🏪' },
  { key: 'help', label: '도움말', desc: '이용 방법 및 자주 묻는 질문을 확인해 보세요', icon: '❓' },
];

/** 메뉴판 (Figma 41:24322 메뉴 화면). target 이 참인 메뉴를 전부 담으면 목표 달성 */
export interface KioskMenu {
  name: string;
  price: number;
  target?: boolean;
}

export const KIOSK_MENUS: KioskMenu[] = [
  { name: '라면', price: 4500, target: true },
  { name: '김밥', price: 3500, target: true },
  { name: '떡볶이', price: 4000 },
  { name: '치즈라면', price: 5000 },
  { name: '참치김밥', price: 4000 },
  { name: '돈까스', price: 7500 },
];

/** 단계 표시용 라벨. Figma 5개 화면(도입·시작·메뉴·결제·완료)에 대응 */
export const KIOSK_STEPS = ['난이도 선택', '서비스 선택', '메뉴 담기', '결제하기', '완료'] as const;

/** 마스코트 말풍선 대사 (Figma 각 단계 화면) */
export const KIOSK_MESSAGES = {
  intro: '키오스크 사용을\n함께 연습해봐요!',
  service: '손자와 식당을 방문했어요!\n김밥과 라면을 1개씩 장바구니에 넣어볼까요?',
  serviceWrong: "예약 접수를 잘못 눌렀어요!\n'주문하기'를 눌러볼까요?",
  menu: '주문하기를 눌렀어요!\n김밥과 라면을 1개씩 담아볼까요?',
  menuReady: '좋아요!\n이제 결제하기를 눌러서 결제해볼까요?',
  done: '김밥이랑 라면을 주문했어요!\n다른 것도 연습해볼까요?',
} as const;

// ─────────────────────────── 학부모 · AI 명상 (PROG_002-06e) ───────────────────────────

/** 도입부 3단계 소개 카드 (Figma 41:27207 「세 번의 숨으로 완성되는 세션」) */
export interface MeditationFlowCard {
  /** 원 안에 표시되는 한자 */
  mark: string;
  title: string;
  desc: string;
}

export const MEDITATION_FLOW: MeditationFlowCard[] = [
  {
    mark: '間',
    title: '지금 상태를 듣습니다',
    desc: '짧은 음성 또는 텍스트로\n오늘의 컨디션과 감정을 전해주세요.',
  },
  {
    mark: '織',
    title: '호흡과 문장을 짭니다',
    desc: 'AI가 호흡 길이, 배경음, 안내 문장을\n지금 상태에 맞게 조합합니다.',
  },
  {
    mark: '間',
    title: '함께 숨을 고릅니다',
    desc: '목소리를 따라 들이쉬고 내쉬며,\n끝난 뒤엔 오늘의 변화를 기록해드려요.',
  },
];

/** 명상 세션의 한 단계 — seconds 동안 guide 문장을 보여주고 타이머가 줄어든다 */
export interface MeditationStep {
  label: string;
  guide: string;
  seconds: number;
}

/** 상황 선택지. 상황마다 다른 호흡 시퀀스를 안내한다 */
export interface MeditationSituation {
  key: string;
  label: string;
  desc: string;
  steps: MeditationStep[];
}

export const MEDITATION_SITUATIONS: MeditationSituation[] = [
  {
    key: 'sleep',
    label: '잠들기 전',
    desc: '하루를 정리하고 깊은 잠으로 이어지는 느린 호흡',
    steps: [
      { label: '준비', guide: '편안히 누워 눈을 감고, 몸의 무게를 바닥에 맡겨보세요.', seconds: 10 },
      { label: '들숨', guide: '코로 천천히 숨을 들이쉬며 배를 부풀려 보세요.', seconds: 4 },
      { label: '멈춤', guide: '숨을 머금은 채 잠시 고요함을 느껴보세요.', seconds: 7 },
      { label: '날숨', guide: '입으로 길게 내쉬며 오늘의 긴장을 흘려보내세요.', seconds: 8 },
      { label: '마무리', guide: '호흡이 잔잔해진 몸을 느끼며 그대로 잠을 청해보세요.', seconds: 10 },
    ],
  },
  {
    key: 'tension',
    label: '긴장될 때',
    desc: '면접·발표 전 두근거림을 가라앉히는 안정 호흡',
    steps: [
      { label: '준비', guide: '허리를 펴고 앉아 어깨의 힘을 툭 내려놓으세요.', seconds: 8 },
      { label: '들숨', guide: '넷을 세며 코로 숨을 들이쉬세요.', seconds: 4 },
      { label: '멈춤', guide: '넷을 세며 숨을 부드럽게 붙잡아 두세요.', seconds: 4 },
      {
        label: '날숨',
        guide: '넷을 세며 천천히 내쉬고, 심장 박동이 느려지는 것을 느껴보세요.',
        seconds: 4,
      },
      { label: '마무리', guide: '"나는 준비되어 있다"라고 마음속으로 말해보세요.', seconds: 8 },
    ],
  },
  {
    key: 'anger',
    label: '화가 날 때',
    desc: '욱하는 마음을 한 템포 늦추는 진정 호흡',
    steps: [
      {
        label: '준비',
        guide: '잠시 자리에서 멈추고 두 발이 바닥에 닿은 감각에 집중하세요.',
        seconds: 8,
      },
      { label: '들숨', guide: '코로 깊게 들이쉬며 감정을 있는 그대로 바라보세요.', seconds: 5 },
      { label: '날숨', guide: '길게 내쉬며 "지금은 지나간다"라고 떠올려 보세요.', seconds: 7 },
      { label: '반복', guide: '들숨과 날숨을 한 번 더, 이번엔 더 느리게 반복하세요.', seconds: 12 },
      { label: '마무리', guide: '가라앉은 마음으로 지금 할 일 하나만 떠올려 보세요.', seconds: 8 },
    ],
  },
  {
    key: 'family',
    label: '아이와 함께',
    desc: '자녀와 마주 앉아 함께하는 짧은 가족 명상',
    steps: [
      { label: '준비', guide: '아이와 마주 앉아 서로의 눈을 보고 미소 지어 보세요.', seconds: 8 },
      { label: '들숨', guide: '꽃향기를 맡듯 함께 코로 숨을 들이쉬어요.', seconds: 4 },
      { label: '날숨', guide: '촛불을 끄듯 입으로 후- 하고 함께 내쉬어요.', seconds: 6 },
      { label: '반복', guide: '서로의 호흡 소리에 귀 기울이며 세 번 더 반복해요.', seconds: 15 },
      { label: '마무리', guide: '오늘 고마웠던 일 하나씩을 서로에게 이야기해 보세요.', seconds: 10 },
    ],
  },
];
