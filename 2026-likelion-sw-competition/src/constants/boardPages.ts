import type { FilterOption } from '@/components/common/FilterChips';
import { PATH } from '@/routes/paths';

/**
 * 보리마당 게시판 설정.
 * 목록/상세/작성 화면이 이 표 하나로 구동된다. (Figma COMM_001~004)
 */
export interface BoardConfig {
  /** 목업/API 에서 사용할 게시판 키 */
  key: string;
  /** 게시판 이름 (탭·작성 화면 등에서 사용) */
  title: string;
  /** 배너 제목 — Figma 는 게시판마다 슬로건형 문장을 쓴다. 없으면 title 사용 */
  bannerTitle?: string;
  description: string;
  listPath: string;
  /** 목록 오른쪽 끝에 답변 상태(답변대기/답변완료)를 노출하는 게시판 */
  hasStatus?: boolean;
  /** 목록 상단 밑줄형 분류 탭. '전체' 는 목록 화면이 자동으로 붙인다 */
  filters?: FilterOption[];
  /** 회원이 글을 쓸 수 있는 게시판인지 */
  writable?: boolean;
  writePath?: string;
  /** 작성 화면 배너 제목 (Figma 96:18414 「질문 작성하기」 · 96:18561 「글 작성하기」) */
  writeTitle?: string;
  /** 작성 화면의 글 유형 선택지 */
  writeTypes?: string[];
  /** 작성 화면 제목·본문 플레이스홀더 */
  writeTitlePlaceholder?: string;
  writeBodyPlaceholder?: string;
}

export const BOARDS: Record<string, BoardConfig> = {
  // COMM_001 · 41:23764 / 41:23811
  notice: {
    key: 'notice',
    title: '공지사항',
    description: '연화마당 운영과 프로그램 관련 공지입니다.',
    listPath: PATH.COMM.NOTICE,
  },
  // COMM_002 · 121:21769 / 121:21925
  story: {
    key: 'story',
    title: '보리이야기',
    bannerTitle: '배움과 나눔의 순간을 이야기로 전합니다.',
    description: '연화마당 참여자와 운영진의 이야기를 담았습니다.',
    listPath: PATH.COMM.STORY,
    filters: [
      { value: '참여자 이야기', label: '참여자 이야기' },
      { value: '멘토 이야기', label: '멘토 이야기' },
      { value: '운영진 노트', label: '운영진 노트' },
    ],
    writable: true,
    writePath: PATH.COMM.STORY_WRITE,
    writeTitle: '이야기 작성하기',
    writeTypes: ['참여자 이야기', '멘토 이야기'],
    writeTitlePlaceholder: '이야기 제목을 작성해주세요',
    writeBodyPlaceholder: '나누고 싶은 경험을 자유롭게 작성해주세요',
  },
  // COMM_003 · 96:18299 / 96:18382 / 96:18414
  qna: {
    key: 'qna',
    title: '묻고답하기',
    bannerTitle: '궁금한 점을 묻고, 함께 답을 찾아보세요.',
    description: '질문과 답변을 나누는 공간입니다.',
    listPath: PATH.COMM.QNA,
    hasStatus: true,
    filters: [
      { value: '질문', label: '질문' },
      { value: '답변완료', label: '답변완료' },
      { value: '공지', label: '공지' },
    ],
    writable: true,
    writePath: PATH.COMM.QNA_WRITE,
    writeTitle: '질문 작성하기',
    writeTypes: ['질문', '건의'],
    writeTitlePlaceholder: '질문 제목을 작성해주세요',
    writeBodyPlaceholder: '궁금한 내용을 작성해주세요',
  },
  // COMM_004 · 96:18455 / 96:18528 / 96:18561
  talk: {
    key: 'talk',
    title: '소통마당',
    bannerTitle: '활동 경험과 이야기를 자유롭게 나눠보세요.',
    description: '참여자들의 후기와 정보를 공유하는 공간입니다.',
    listPath: PATH.COMM.TALK,
    filters: [
      { value: '후기', label: '후기' },
      { value: '정보공유', label: '정보공유' },
      { value: '자유', label: '자유' },
    ],
    writable: true,
    writePath: PATH.COMM.TALK_WRITE,
    writeTitle: '글 작성하기',
    writeTypes: ['후기', '정보공유'],
    writeTitlePlaceholder: '글 제목을 작성해주세요',
    writeBodyPlaceholder: '나누고 싶은 이야기를 작성해주세요',
  },
};

export const getBoardConfig = (board: string) => BOARDS[board];
