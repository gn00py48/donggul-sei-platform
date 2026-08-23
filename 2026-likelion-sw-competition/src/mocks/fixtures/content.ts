import { contentPhoto } from '@/constants/images';
import type { ContentItem } from '@/types';

/** 공덕나눔·결실마당·연등모임 콘텐츠 카테고리 정의 (필터 칩 = 전체 + 아래 목록) */
export const CONTENT_CATEGORIES: Record<string, string[]> = {
  learn: ['교육 동영상', '공동개발 교육콘텐츠', '교과연계 콘텐츠', '교육자료'],
  knowledge: ['특강 영상', '학생 발표 영상', '세미나', '전문가 강연'],
  sketch: ['교육 현장', '행사 현장', '봉사 활동'],
  shortform: ['코딩 상식', '진로 이야기', 'AI 팁'],
  cardnews: ['SW 상식', 'AI 윤리', '진로 가이드'],
  resources: ['강의자료', '활동 산출물', '서식'],
  event: ['교육 성과', '행사 성과', '동아리 성과'],
  gallery: ['교육', '행사', '동아리'],
  best: ['교육 사례', '운영 사례', '협력 사례'],
  archive: ['연차 자료집', '사업 보고서', '요약집', '사례집', '보고서', '통계'],
  'club-activity': ['멋쟁이사자처럼', 'HI-SW 봉사단', '공동'],
  'club-gallery': ['멋쟁이사자처럼', 'HI-SW 봉사단', '공동'],
  'club-result': ['멋쟁이사자처럼', 'HI-SW 봉사단', '공동'],
  materials: ['강의자료', '실습자료', '교안', '참고자료'],
};

const TITLES: Record<string, string[]> = {
  learn: [
    '블록코딩 첫걸음 (초등)',
    '파이썬 데이터 분석 기초 강의',
    'AI 윤리 공동 교안 (교원용)',
    'SW 융합수업 공동 콘텐츠 팩',
    '수학 연계 알고리즘 활동지',
    '사회 연계 데이터 시각화 수업',
    '생성형 AI 입문 워크북',
    '초등 SW 놀이터 수업 지도안',
    '중등 AI 기초 실습 자료집',
    '고등 진로 연계 AI 탐구 교안',
    '스크래치로 배우는 알고리즘',
    '데이터 리터러시 학습지',
  ],
  knowledge: [
    '생성형 AI, 어떻게 활용할까',
    '데이터 리터러시 오픈 특강',
    'AI 해커톤 우수팀 발표',
    '데이터 분석 프로젝트 발표회',
    'SW 교육 혁신 세미나',
    'AI 윤리 라운드테이블',
    '산업 현장의 AI 활용 사례',
    '개발자 커리어 특강',
    'SW 창업 성공 사례 강연',
    '지역 연계 SW 교육 세미나',
  ],
  sketch: [
    '2026 성과공유회 현장 스케치',
    '초등 SW 놀이터 수업 현장',
    '교원 AI 연수 2일차',
    '가치확산 동아리 발대식',
    '지역 아동센터 교육봉사',
    '중등 AI 캠프 마지막 날',
    'SW 융합 페스타 부스 운영',
    '학부모 생활 AI 특강 현장',
  ],
  shortform: [
    '60초 코딩 상식 #12',
    '30초 만에 이해하는 알고리즘',
    'AI가 그림을 그리는 원리',
    '개발자가 쓰는 프롬프트 3가지',
    '비전공자도 하는 데이터 분석',
    '진로 고민 될 때 보는 영상',
  ],
  cardnews: [
    '한 장으로 보는 생성형 AI',
    'AI 윤리 5가지 원칙',
    'SW 전공 진로 지도',
    '초등학생을 위한 코딩 용어',
    '데이터로 보는 가치확산 성과',
    '학부모가 알아야 할 디지털 안전',
  ],
  resources: [
    '2026 상반기 강의자료 모음',
    'AI 윤리 교육 슬라이드',
    '해커톤 산출물 아카이브',
    '프로그램 신청서 서식',
    '활동 보고서 양식',
    '수료증 발급 안내문',
  ],
  event: [
    '2026 상반기 SW 체험교육 성과',
    '교원 AI 활용 연수 결과 보고',
    '가치확산 동아리 활동 성과',
    '지역 연계 교육봉사 성과',
    '초등 SW 놀이터 운영 성과',
    'AI 해커톤 운영 결과',
  ],
  gallery: [
    '성과공유회 단체 사진',
    'SW 놀이터 수업 사진',
    '해커톤 시상식',
    '동아리 봉사활동 현장',
    '교원 연수 수료식',
    '학부모 특강 현장',
  ],
  best: [
    'AI 해커톤 대상 — 동국 SW 융합팀',
    '교과연계 SW 수업 우수 사례',
    '지역 아동센터 협력 우수 사례',
    '학부모 참여형 프로그램 우수 사례',
    '동아리 자율 프로젝트 우수 사례',
  ],
  archive: [
    '2025 가치확산 성과자료집',
    '2024 가치확산 성과자료집',
    '2026 상반기 사업 보고서',
    '2025 하반기 사업 보고서',
    '2023 가치확산 성과 자료집',
    '2026 상반기 성과 요약집',
    '대상별 프로그램 운영 사례집',
    '우수사례 모음집 2025',
    '동아리 활동 성과집 2025',
    '교원 연수 성과 보고서',
    '학부모 AI 교육 성과집',
    '협력기관 연계 성과 백서',
  ],
  'club-activity': [
    '멋쟁이사자처럼 8월 정기 세션',
    'HI-SW 봉사단 지역 교육봉사',
    '멋쟁이사자처럼 아이디어톤',
    'HI-SW 봉사단 디지털 배움터',
    '멋쟁이사자처럼 신입 부원 OT',
    'HI-SW 봉사단 시니어 스마트폰 교실',
    // 동아리 소개(CLUB_001) 최근 활동 6칸을 채우기 위한 추가분
    '멋쟁이사자처럼 12기 아이디어톤',
    'HI-SW 봉사단 찾아가는 SW 교실',
    '동아리 연합 성과공유 워크숍',
    '멋쟁이사자처럼 웹 서비스 개발 스터디 발표회',
    'HI-SW 봉사단 시니어 배움터 수료식',
    '연합 신입 부원 온보딩 워크숍',
  ],
  'club-gallery': [
    '아이디어톤 팀별 발표',
    '교육봉사 현장 사진',
    '정기 세션 스터디',
    '디지털 배움터 수료식',
    '신입 부원 OT 단체 사진',
    '동아리 연합 워크숍',
  ],
  'club-result': [
    '2025 동아리 활동 성과 보고',
    '중앙 해커톤 우수상 수상',
    'IT 봉사 누적 500시간 달성',
    '지역 아동센터 연계 협약 체결',
    '웹 서비스 프로젝트 5건 배포',
    '디지털 배움터 우수 지원단 선정',
    '신입 부원 42명 모집 완료',
    '교내 창업경진대회 본선 진출',
    '2025 봉사 우수 동아리 표창',
  ],
  materials: [
    '초등 블록코딩 워크북',
    '중등 알고리즘 실습 자료',
    '고등 AI 멘토링 활동지',
    '대학생 데이터 분석 실습 노트북',
    '교원 AI 윤리 수업 교안',
    '학부모 생활 AI 안내서',
    '파이썬 기초 강의자료',
    'SW 융합수업 참고자료',
  ],
};

const BODY = `본 콘텐츠는 동국대학교 SW·AI 가치확산 사업의 일환으로 제작되었습니다.

교육 현장에서 바로 활용할 수 있도록 구성했으며, 대상별 난이도에 맞춰 단계적으로 학습할 수 있습니다. 자세한 내용은 첨부 자료를 확인해 주세요.

문의는 인연신청 > 문의하기를 이용해 주시기 바랍니다.`;

const dateOf = (index: number) => {
  const base = new Date(2026, 4, 22); // 2026.05.22 기준으로 12일씩 역순
  base.setDate(base.getDate() - index * 12);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
};

/** 등록 주체 — 결실마당·연등모임 카드에 표기된다 (Figma 성과갤러리 기준) */
const AUTHORS = ['SW 교육원', '멋쟁이사자처럼', 'HI-SW 봉사단'];

/** 카테고리별 목업 콘텐츠를 생성한다. id는 카테고리 안에서 1부터 시작 */
const buildContents = (key: string): ContentItem[] => {
  const titles = TITLES[key] ?? [];
  const categories = CONTENT_CATEGORIES[key] ?? ['기타'];

  return titles.map((title, index) => ({
    id: index + 1,
    title,
    category: categories[index % categories.length] ?? '기타',
    author: AUTHORS[index % AUTHORS.length],
    date: dateOf(index),
    views: 320 - index * 17,
    body: BODY,
    thumbnailUrl: contentPhoto(key, index),
    ...(key === 'resources' || key === 'archive' || key === 'materials'
      ? { fileName: `${title}.pdf`, fileSize: `${(1.2 + index * 0.4).toFixed(1)}MB` }
      : {}),
  }));
};

export const CONTENTS: Record<string, ContentItem[]> = Object.fromEntries(
  Object.keys(TITLES).map((key) => [key, buildContents(key)]),
);
