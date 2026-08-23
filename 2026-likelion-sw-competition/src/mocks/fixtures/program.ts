import type { Post, Program } from '@/types';

export const PROGRAMS: Program[] = [
  {
    id: 1,
    title: '초등 SW 놀이터',
    status: '모집중',
    applyPeriod: '2026.06.01 ~ 06.15',
    runPeriod: '2026.06.20 ~ 07.11 (매주 토 10:00)',
    target: '초등학생',
    dday: 7,
    description: '블록코딩과 AI 퀴즈로 SW를 처음 만나는 체험형 과정입니다.',
  },
  {
    id: 2,
    title: '교원 AI 활용 특강',
    status: '모집중',
    applyPeriod: '2026.06.05 ~ 06.20',
    runPeriod: '2026.06.27 ~ 07.18 (매주 금 15:00)',
    target: '교원',
    dday: 12,
    description: 'AI 윤리와 프롬프트 설계를 수업에 적용하는 교원 연수입니다.',
  },
  {
    id: 3,
    title: '초등 SW 멘토링 클럽',
    status: '접수예정',
    applyPeriod: '2026.06.20 ~ 07.04',
    runPeriod: '2026.07.10 ~ 08.14 (매주 목 14:00)',
    target: '초등학생',
    dday: 26,
    description: '대학생 멘토와 함께하는 소규모 SW 멘토링입니다.',
  },
  {
    id: 4,
    title: '고등 AI 진로 캠프',
    status: '모집중',
    applyPeriod: '2026.06.10 ~ 06.24',
    runPeriod: '2026.07.05 ~ 07.06 (1박 2일)',
    target: '고등학생',
    dday: 16,
    description: '진로 탐색과 포트폴리오 작성을 함께 진행하는 집중 캠프입니다.',
  },
  {
    id: 5,
    title: '대학생 데이터 분석 부트캠프',
    status: '진행중',
    applyPeriod: '2026.04.20 ~ 05.06',
    runPeriod: '2026.05.12 ~ 07.28 (매주 화·목 19:00)',
    target: '대학생',
    description: '실데이터로 분석부터 발표까지 완주하는 실전형 과정입니다.',
  },
  {
    id: 6,
    title: '학부모 생활 AI 교실',
    status: '모집중',
    applyPeriod: '2026.06.08 ~ 06.22',
    runPeriod: '2026.06.29 ~ 07.20 (매주 월 10:00)',
    target: '학부모',
    dday: 14,
    description: '일상에서 안전하게 AI를 활용하는 방법을 배웁니다.',
  },
  {
    id: 7,
    title: '중등 AI 기초 캠프',
    status: '종료',
    applyPeriod: '2026.03.02 ~ 03.16',
    runPeriod: '2026.03.23 ~ 04.20',
    target: '중학생',
    description: '퀴즈와 실습으로 SW·AI 기초 개념을 익히는 과정입니다.',
  },
];

/** 수행길 배움마당 대상별 추천 콘텐츠 */
export const LEARN_CONTENTS: Record<
  string,
  { badge: string; headline: string; keywords: string; items: { label: string; desc: string }[] }
> = {
  elem: {
    badge: '초등학생 · AI 퀴즈 콘텐츠',
    headline: 'AI 퀴즈 체험하기',
    keywords: 'AI 퀴즈 · 블록코딩 · 체험교실',
    items: [
      { label: '학습 콘텐츠', desc: '초등학생 대상 AI 퀴즈 학습을 시작합니다.' },
      { label: '강의', desc: '단계별로 구성된 추천 학습 경로입니다.' },
      { label: '자료', desc: '수업에 활용할 수 있는 실습 자료를 제공합니다.' },
    ],
  },
  middle: {
    badge: '중학생 · AI 퀴즈 콘텐츠',
    headline: '퀴즈로 익히는 SW·AI 기초',
    keywords: 'AI 퀴즈 · 알고리즘 · 실습',
    items: [
      { label: '학습 콘텐츠', desc: '중학생 눈높이의 AI 퀴즈와 해설을 제공합니다.' },
      { label: '강의', desc: '알고리즘 기초부터 차근차근 학습합니다.' },
      { label: '자료', desc: '수업·자기주도 학습용 실습 자료입니다.' },
    ],
  },
  high: {
    badge: '고등학생 · AI 멘토링',
    headline: '진로와 연결되는 AI 멘토링',
    keywords: 'AI 멘토링 · 진로 탐색 · 포트폴리오',
    items: [
      { label: '멘토링', desc: '전공·진로 고민을 함께 정리하는 1:1 멘토링입니다.' },
      { label: '포트폴리오', desc: '활동 기록을 포트폴리오로 정리합니다.' },
      { label: '자료', desc: '진로 탐색에 필요한 참고 자료를 제공합니다.' },
    ],
  },
  univ: {
    badge: '대학생 · 실전 역량',
    headline: '토론 공간과 취업 준비를 한곳에서',
    keywords: '토론 공간 · 취업 수기 · 이력서 첨삭',
    items: [
      { label: '토론 공간', desc: '팀원 모집과 자유 토론을 진행합니다.' },
      { label: '취업 수기', desc: '선배들의 합격 수기를 확인합니다.' },
      { label: '이력서 첨삭', desc: '이력서·자기소개서 첨삭을 신청합니다.' },
    ],
  },
  teacher: {
    badge: '교원 · AI 윤리 연수',
    headline: '책임 있는 AI 활용을 위한 교원 연수',
    keywords: 'AI 윤리 · 프롬프트 · 수업 설계',
    items: [
      { label: 'AI 윤리교육', desc: '수업에 적용 가능한 AI 윤리 기준을 학습합니다.' },
      { label: '프롬프트 공유', desc: '교원들이 검증한 프롬프트를 공유합니다.' },
      { label: '자료', desc: '공동개발 교안과 수업 설계 자료입니다.' },
    ],
  },
  parent: {
    badge: '학부모 · 생활 AI',
    headline: '일상에서 안전하게 쓰는 생활 AI',
    keywords: '생활 AI · 디지털 안전 · 명상',
    items: [
      { label: '생활 AI', desc: '가정에서 활용할 수 있는 AI 서비스를 익힙니다.' },
      { label: '디지털 안전', desc: '자녀와 함께 지키는 디지털 안전 수칙입니다.' },
      { label: '자료', desc: '학부모 대상 안내 자료를 제공합니다.' },
    ],
  },
};

const NOTICE_BODY = `연화마당을 이용해 주셔서 감사합니다.

본 안내는 플랫폼 이용과 관련한 주요 사항을 정리한 것입니다. 프로그램 신청은 인연신청 > 참여신청에서, 신청 결과 확인은 마이보리수 > 신청 내역에서 가능합니다.

기타 문의는 인연신청 > 문의하기를 이용해 주세요.`;

export const NOTICES: Post[] = [
  {
    id: 1,
    title: '[필독] 연화마당 이용 안내',
    author: '운영팀',
    date: '2026.05.20',
    views: 1284,
    pinned: true,
    hasFile: true,
    body: NOTICE_BODY,
  },
  {
    id: 2,
    title: '2026 상반기 참여활동 모집 안내',
    author: '운영팀',
    date: '2026.05.18',
    views: 964,
    pinned: true,
    hasFile: true,
    body: NOTICE_BODY,
  },
  {
    id: 3,
    title: '가치확산 동아리 신입 부원 모집',
    author: '운영팀',
    date: '2026.05.03',
    views: 733,
    hasFile: true,
    body: NOTICE_BODY,
  },
  {
    id: 4,
    title: '성과공유회 참가 신청 접수',
    author: '운영팀',
    date: '2026.05.12',
    views: 651,
    body: NOTICE_BODY,
  },
  {
    id: 5,
    title: '홈페이지 개편 안내',
    author: '운영팀',
    date: '2026.04.28',
    views: 587,
    body: NOTICE_BODY,
  },
  {
    id: 6,
    title: '교원 연수 일정 변경 안내',
    author: '운영팀',
    date: '2026.04.14',
    views: 402,
    body: NOTICE_BODY,
  },
  {
    id: 7,
    title: '개인정보 처리방침 개정 안내',
    author: '운영팀',
    date: '2026.03.30',
    views: 318,
    body: NOTICE_BODY,
  },
  {
    id: 8,
    title: '시스템 점검에 따른 서비스 일시 중단',
    author: '운영팀',
    date: '2026.03.11',
    views: 274,
    body: NOTICE_BODY,
  },
];

export const QNA_POSTS: Post[] = [
  {
    id: 1,
    title: '프로그램 신청 후 취소는 어디서 하나요?',
    author: '김*연',
    date: '2026.05.21',
    views: 142,
    status: '답변완료',
    body: '신청한 프로그램을 취소하고 싶은데 메뉴를 못 찾겠습니다.',
    answer: '마이보리수 > 신청 내역에서 해당 건을 선택하면 취소할 수 있습니다.',
  },
  {
    id: 2,
    title: '교원 연수 수료증은 언제 발급되나요?',
    author: '박*수',
    date: '2026.05.19',
    views: 118,
    status: '답변완료',
    body: '연수 종료 후 수료증 발급 시점이 궁금합니다.',
    answer: '전 차시 이수 확인 후 영업일 기준 3일 이내에 마이보리수 > 수료 내역에서 발급됩니다.',
  },
  {
    id: 3,
    title: '학부모도 참여할 수 있는 과정이 있나요?',
    author: '이*희',
    date: '2026.05.16',
    views: 96,
    status: '답변대기',
    body: '자녀와 함께 들을 수 있는 과정이 있는지 궁금합니다.',
  },
  {
    id: 4,
    title: '동아리 신청 자격이 어떻게 되나요?',
    author: '최*진',
    date: '2026.05.14',
    views: 88,
    status: '답변완료',
    body: '재학생만 가능한가요?',
    answer: '재학생 우선이며, 잔여 인원이 있을 경우 지역 주민도 참여할 수 있습니다.',
  },
  {
    id: 5,
    title: '자료실 파일이 열리지 않습니다',
    author: '정*우',
    date: '2026.05.10',
    views: 74,
    status: '답변완료',
    hasFile: true,
    body: 'PDF 파일을 내려받았는데 열리지 않습니다.',
    answer: '브라우저 캐시를 지운 뒤 다시 시도해 주세요. 반복되면 문의하기로 알려주시기 바랍니다.',
  },
  {
    id: 6,
    title: '수업 자료를 학교에서 사용해도 되나요?',
    author: '한*민',
    date: '2026.05.02',
    views: 65,
    status: '답변대기',
    body: '공동개발 교육콘텐츠의 저작권 범위가 궁금합니다.',
  },
];

/**
 * 보리이야기 (COMM_002 · Figma 121:21769).
 * 분류 탭(참여자 이야기 · 멘토 이야기 · 운영진 노트)이 category 로 걸러진다.
 */
export const STORY_POSTS: Post[] = [
  {
    id: 1,
    title: '[운영진 노트] 연화마당이 걸어온 1년을 돌아보며',
    author: '운영팀',
    date: '2026.05.19',
    views: 742,
    pinned: true,
    category: '운영진 노트',
    body: '첫 해를 함께 만들어 주신 모든 분들께 감사드립니다. 지난 1년간 초등학생부터 학부모까지 2,400여 명이 연화마당을 다녀갔습니다.',
  },
  {
    id: 2,
    title: '코딩이 처음이었던 제가 팀 프로젝트를 완주하기까지',
    author: '김서연',
    date: '2026.05.16',
    views: 531,
    category: '참여자 이야기',
    body: '데이터 분석 부트캠프에 지원할 때만 해도 파이썬 설치조차 버거웠습니다. 12주 뒤 저는 팀의 데이터 전처리를 맡고 있었습니다.',
  },
  {
    id: 3,
    title: '멘토로 참여하며 오히려 제가 배운 것들',
    author: '박준호',
    date: '2026.05.11',
    views: 468,
    category: '멘토 이야기',
    body: '설명하려면 두 배로 알아야 한다는 말을 실감했습니다. 고등학생들의 질문은 늘 제 이해의 빈틈을 정확히 찔렀습니다.',
  },
  {
    id: 4,
    title: '아이와 함께 키오스크를 연습하고 나서',
    author: '이정미',
    date: '2026.05.04',
    views: 392,
    category: '참여자 이야기',
    body: '주문 화면 앞에서 늘 뒷사람 눈치를 봤는데, 연습해 보고 나니 이제는 천천히 눌러도 괜찮다는 마음이 생겼습니다.',
  },
  {
    id: 5,
    title: '수업에 AI를 들이기까지 고민했던 세 가지',
    author: '최은영',
    date: '2026.04.28',
    views: 355,
    category: '멘토 이야기',
    body: '평가의 공정성, 학생의 사고 과정, 그리고 교사의 역할. 결론부터 말하면 도구는 바뀌어도 수업의 중심은 그대로였습니다.',
  },
  {
    id: 6,
    title: '[운영진 노트] 봉사단 배정, 이렇게 정하고 있습니다',
    author: '운영팀',
    date: '2026.04.20',
    views: 287,
    category: '운영진 노트',
    body: '지역·이동 거리·전공 적합도 순으로 검토합니다. 배정 결과에 대한 문의는 문의하기로 남겨 주세요.',
  },
];

/**
 * 소통마당 (COMM_004 · Figma 96:18455).
 * 분류 탭(후기 · 정보공유 · 자유)이 category 로 걸러진다.
 */
export const TALK_POSTS: Post[] = [
  {
    id: 1,
    title: '[공지] 소통마당 이용 규칙을 안내드립니다',
    author: '운영팀',
    date: '2026.05.20',
    views: 611,
    pinned: true,
    category: '자유',
    body: '서로 존중하는 표현을 사용해 주세요. 홍보성 글과 개인정보가 포함된 글은 안내 없이 삭제될 수 있습니다.',
  },
  {
    id: 2,
    title: '데이터 분석 부트캠프 12주 완주 후기',
    author: '김서연',
    date: '2026.05.18',
    views: 428,
    category: '후기',
    hasFile: true,
    body: '주차별로 무엇을 배웠고 어디서 막혔는지 정리했습니다. 지원을 고민 중이신 분들께 도움이 되면 좋겠습니다.',
  },
  {
    id: 3,
    title: '공모전 준비할 때 쓴 무료 데이터셋 모음',
    author: '박준호',
    date: '2026.05.15',
    views: 396,
    category: '정보공유',
    body: '공공데이터포털, AI Hub, 서울열린데이터광장 순으로 정리했습니다. 전처리 난이도도 같이 적어 뒀습니다.',
  },
  {
    id: 4,
    title: '교원 AI 윤리 연수 들으신 분 계신가요?',
    author: '최은영',
    date: '2026.05.09',
    views: 274,
    category: '자유',
    body: '2학기 수업 설계에 반영하려는데, 실습 비중이 어느 정도였는지 궁금합니다.',
  },
  {
    id: 5,
    title: '중앙 해커톤 참가 후기 — 36시간의 기록',
    author: '강근우',
    date: '2026.05.02',
    views: 512,
    category: '후기',
    body: '기획에 8시간을 쓴 게 신의 한 수였습니다. 팀을 꾸릴 때 역할부터 정하고 시작하시길 권합니다.',
  },
  {
    id: 6,
    title: '포트폴리오 정리에 쓸 만한 템플릿 공유합니다',
    author: '신유민',
    date: '2026.04.25',
    views: 341,
    category: '정보공유',
    hasFile: true,
    body: '활동 → 역할 → 결과 → 배운 점 순서로 채우면 됩니다. 마이보리수 포트폴리오와 항목을 맞춰 뒀습니다.',
  },
];
