/**
 * 목록/상세가 같은 구조인 화면들을 하나의 컴포넌트로 처리하기 위한 설정.
 * 공덕나눔 6 · 결실마당 4 · 연등모임 3 = 13개 화면이 이 표 하나로 구동된다.
 *
 * key   : URL 세그먼트 (`/cont/learn` → 'cont/learn')
 * fixture: 목업 데이터 키
 */
export interface ContentPageConfig {
  /** 배너 제목 */
  title: string;
  /** 배너 설명 */
  description: string;
  /** 목업/실 API에서 사용할 카테고리 키 */
  fixture: string;
  /** 카드 비율. 숏폼만 세로형 */
  ratio?: string;
  /** 자료실·성과 자료집처럼 첨부파일 중심이면 true — 자료집 카드 그리드로 렌더링 */
  fileBased?: boolean;
  /**
   * 카드의 파란 라벨에 표시할 필드.
   * Figma 기준 배움나눔·함께 배움은 분류, 나머지는 등록 주체(단체명)를 보여준다.
   */
  labelField?: 'category' | 'author';
  /** 페이지 크기. 미지정 시 9 (숏폼 8 · 자료집 12) */
  pageSize?: number;
  /** 상세 화면이 없는 목록 전용 화면이면 true (라우터 미등록 구간) */
  listOnly?: boolean;
  /** 자료집형 상세에서 다운로드·소개 섹션에 붙일 명사 (성과 자료집 → '자료집') */
  fileNoun?: string;
}

export const CONTENT_PAGES: Record<string, ContentPageConfig> = {
  // ── 공덕나눔 ──
  'cont/learn': {
    title: '배움나눔',
    description: '교육·학습에 바로 활용하는 콘텐츠입니다.',
    fixture: 'learn',
  },
  'cont/knowledge': {
    title: '함께 배움',
    description: '특강·발표·세미나·전문가 강연을 함께 배우는 콘텐츠입니다.',
    fixture: 'knowledge',
  },
  'cont/sketch': {
    title: '행사스케치',
    description: 'SW 교육원의 행사 현장을 사진으로 만나보세요.',
    fixture: 'sketch',
    labelField: 'author',
  },
  'cont/shortform': {
    title: '숏폼',
    description: '짧은 영상으로 만나는 SW·AI 이야기.',
    fixture: 'shortform',
    ratio: '9 / 16',
    labelField: 'author',
    pageSize: 8,
  },
  'cont/cardnews': {
    title: '카드뉴스',
    description: '한 장으로 이해하는 SW·AI 이야기.',
    fixture: 'cardnews',
    labelField: 'author',
  },
  'cont/resources': {
    title: '자료실',
    description: '교육자료와 활동 산출물을 확인하고 내려받을 수 있습니다.',
    fixture: 'resources',
    labelField: 'author',
  },

  // ── 결실마당 ──
  'rslt/event': {
    title: '행사 성과',
    description: 'SW 교육원이 진행한 행사와 프로그램의 성과를 확인해보세요.',
    fixture: 'event',
    labelField: 'author',
  },
  'rslt/gallery': {
    title: '성과갤러리',
    description: '프로그램 참여 활동과 결과물을 사진으로 만나보세요.',
    fixture: 'gallery',
    labelField: 'author',
  },
  'rslt/best': {
    title: '우수사례',
    description: '가치확산 활동의 대표 우수 사례를 소개합니다.',
    fixture: 'best',
    labelField: 'author',
  },
  'rslt/archive': {
    title: '성과 자료집',
    description: '연차별 성과 자료집을 확인하고 내려받을 수 있습니다.',
    fixture: 'archive',
    fileBased: true,
    pageSize: 12,
    fileNoun: '자료집',
  },

  // ── 수행길 ──
  'prog/materials': {
    title: '배움자료',
    description: '교육에 활용할 수 있는 강의자료와 실습자료를 제공합니다.',
    fixture: 'materials',
    fileBased: true,
    pageSize: 12,
  },

  // ── 연등모임 ──
  'club/activity': {
    title: '동아리 활동',
    description: '가치확산 동아리의 활동 소식을 확인해보세요.',
    fixture: 'club-activity',
  },
  'club/gallery': {
    title: '활동 갤러리',
    description: '동아리 활동 현장 사진을 모았습니다.',
    fixture: 'club-gallery',
  },
  'club/result': {
    title: '활동 성과',
    description: '동아리별 활동 성과와 수상 실적을 확인해보세요.',
    fixture: 'club-result',
    listOnly: true,
  },
};

export const getContentPageConfig = (menuKey: string, category: string) =>
  CONTENT_PAGES[`${menuKey}/${category}`];
