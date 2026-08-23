import heroArtA from '@/assets/images/hero-a-art.webp';
import heroArtB from '@/assets/images/hero-b-art.webp';
import heroArtC from '@/assets/images/hero-c-art.webp';
import swAiLogo from '@/assets/logos/sw-ai.svg';
import photoClass from '@/assets/images/photo-class.webp';
import photoHackathon from '@/assets/images/photo-hackathon.webp';
import photoLecture from '@/assets/images/photo-lecture.webp';
import photoMentoring from '@/assets/images/photo-mentoring.webp';
import photoMou from '@/assets/images/photo-mou.webp';
import photoSeminar from '@/assets/images/photo-seminar.webp';

/**
 * 홈 메인 비주얼 3종 (Figma MAIN_001 히어로 A/B/C).
 *
 * 배경(그라디언트·격자·물결)은 HeroSection 이 CSS 로 그리고,
 * 여기서는 우측 장식 이미지와 카피만 정의한다.
 * `art` 는 배경을 제거한 장식 누끼(알파 포함)라 어떤 폭에서도 배경 위에 그대로 얹힌다.
 * 배치는 시안(1440×1070) 좌표에서 뽑았고, 셋 다 프레임 우측 끝에 붙는다.
 */
export interface HeroSlide {
  /** 우측 장식 누끼 (배경 투명) */
  art: string;
  /** 시안 기준 표시 폭 (px). 우측 정렬이라 left 는 필요 없다 */
  artWidth: number;
  /** 시안 기준 상단 오프셋 (px) */
  artTop: number;
  /** 로고 마크를 카피 위에 놓는 슬라이드만 지정 */
  logo?: string;
  /** 카피 줄 단위. bold 인 줄만 굵게 */
  lines: { text: string; bold?: boolean }[];
  /** 스크린리더용 한 줄 요약 */
  alt: string;
}

/** 3항 고정 — 화면에서 인덱스로 접근하므로 튜플로 선언한다 */
export const HERO_SLIDES: [HeroSlide, HeroSlide, HeroSlide] = [
  {
    art: heroArtA,
    artWidth: 858,
    artTop: 194,
    logo: swAiLogo,
    lines: [{ text: '모두의 내일을\n밝히는 경험' }],
    alt: 'SW·AI, 모두의 내일을 밝히는 경험',
  },
  {
    art: heroArtB,
    artWidth: 832,
    artTop: 0,
    lines: [{ text: '씨앗을 심듯,\n코드를 배우고,' }, { text: '깨달음에 이른다', bold: true }],
    alt: '씨앗을 심듯, 코드를 배우고, 깨달음에 이른다',
  },
  {
    art: heroArtC,
    artWidth: 817,
    artTop: 5,
    lines: [{ text: '창조혁신 인재를\n양성합니다.', bold: true }],
    alt: '창조혁신 인재를 양성합니다.',
  },
];

/**
 * 실제 활동 사진.
 * 사진이 추가되면 여기에 import 하고 아래 매핑만 늘리면 화면 코드는 건드릴 필요가 없다.
 *
 * 파일 위치 : src/assets/images/  (webp 권장, 16:9 · 최소 640×360)
 * 원본 PNG 는 design-assets/ 에 있고 git 에는 올라가지 않는다.
 */
export const PHOTOS = {
  /** 초등 SW 놀이터 교육 현장 */
  class: photoClass,
  /** SW교육원 · 파이썬 사용자 모임 업무협약 */
  mou: photoMou,
  /** 중앙 해커톤 — 대규모 행사장 */
  hackathon: photoHackathon,
  /** HI-SW 역량 강화 오픈 세미나 단체사진 */
  seminar: photoSeminar,
  /** 1:1 멘토링 — 멘토와 학생 */
  mentoring: photoMentoring,
  /** 강의실 특강 세션 */
  lecture: photoLecture,
} as const;

export type PhotoKey = keyof typeof PHOTOS;

/**
 * 프로그램 ID → 대표 사진.
 * 매핑이 없는 프로그램은 Thumbnail 의 브랜드 플레이스홀더로 렌더링된다.
 */
export const PROGRAM_PHOTO: Record<number, string> = {
  1: photoClass, // 초등 SW 놀이터
  2: photoMou, // 교원 AI 활용 특강
  3: photoLecture, // 데이터 분석 부트캠프
  4: photoMentoring, // 고교생 AI 멘토링
  5: photoSeminar, // 학부모 생활 AI 교실
  6: photoHackathon, // 중등 AI 기초 캠프
};

/**
 * 콘텐츠 카테고리별 사진 풀.
 * 목록이 길어 한 장만 쓰면 같은 사진이 반복되므로, 카테고리 성격에 맞는 몇 장을 돌려 쓴다.
 *
 * 숏폼(9:16)과 카드뉴스(그래픽 판형)는 가로 사진을 크게 잘라내야 해서
 * 억지로 채우지 않고 브랜드 플레이스홀더를 유지한다 — 세로/그래픽 자산이 생기면 여기에 추가할 것.
 */
const CONTENT_PHOTO_POOL: Record<string, readonly string[]> = {
  learn: [photoLecture, photoClass, photoMentoring],
  knowledge: [photoSeminar, photoLecture, photoMentoring],
  sketch: [photoClass, photoHackathon, photoSeminar],
  resources: [photoLecture, photoClass],
  event: [photoHackathon, photoSeminar, photoMou],
  gallery: [photoClass, photoHackathon, photoSeminar],
  best: [photoMentoring, photoClass, photoMou],
  archive: [photoLecture, photoMou],
  materials: [photoLecture, photoClass],
  'club-activity': [photoHackathon, photoSeminar, photoMentoring],
  'club-gallery': [photoSeminar, photoHackathon, photoClass],
  'club-result': [photoHackathon, photoMou, photoSeminar],
};

/** 카테고리·순번에 맞는 사진을 돌려준다. 풀이 없으면 undefined → 플레이스홀더 */
export const contentPhoto = (category: string, index: number): string | undefined => {
  const pool = CONTENT_PHOTO_POOL[category];
  return pool?.[index % pool.length];
};
