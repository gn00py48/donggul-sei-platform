import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 시연용 사용자 생성 데이터 저장소.
 *
 * 서버가 없으므로 신청·문의·글쓰기 결과가 사라지면 시연이 끊긴다.
 * 여기에 쌓아 두면 목록 화면이 목업 데이터와 합쳐 보여 주므로
 * 「신청 → 내역에서 확인」 같은 흐름을 끝까지 보여 줄 수 있다.
 * localStorage 에 남으므로 새로고침해도 유지된다.
 */

export interface DemoApplication {
  id: number;
  /** 프로그램 · 동아리 */
  type: string;
  title: string;
  appliedAt: string;
  status: '접수' | '승인대기' | '승인' | '반려';
  body?: string;
}

export interface DemoInquiry {
  id: number;
  category: string;
  title: string;
  date: string;
  status: '답변대기' | '답변완료';
  body: string;
  answer?: string;
}

export interface DemoPost {
  id: number;
  title: string;
  author: string;
  date: string;
  views: number;
  category?: string;
  body?: string;
  /** 목록에서 '새 글' 표시 */
  mine?: true;
}

export interface DemoRecord {
  id: number;
  title: string;
  source: string;
  date: string;
  tag?: string;
}

interface DemoState {
  applications: DemoApplication[];
  inquiries: DemoInquiry[];
  /** 게시판 key(notice·story·qna·talk·forum·career …) → 사용자가 쓴 글 */
  posts: Record<string, DemoPost[]>;
  /** 마이보리수 포트폴리오에 담은 항목 */
  portfolio: DemoRecord[];
  /** 수료증을 발급받은 수료 항목 id */
  certificates: number[];

  addApplication: (item: Omit<DemoApplication, 'id' | 'appliedAt'>) => void;
  addInquiry: (item: Omit<DemoInquiry, 'id' | 'date' | 'status'>) => void;
  addPost: (board: string, item: Omit<DemoPost, 'id' | 'date' | 'views' | 'mine'>) => number;
  addPortfolio: (item: Omit<DemoRecord, 'id' | 'date'>) => void;
  issueCertificate: (completionId: number) => void;
  reset: () => void;
}

/** 시연 중 날짜는 '오늘'로 찍힌다 */
const today = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
};

/** 새로 만든 항목은 목업과 겹치지 않도록 큰 번호를 쓴다 */
const nextId = () => 9000 + Math.floor(Math.random() * 999);

export const useDemoStore = create<DemoState>()(
  persist(
    (set) => ({
      applications: [],
      inquiries: [],
      posts: {},
      portfolio: [],
      certificates: [],

      addApplication: (item) =>
        set((state) => ({
          applications: [{ ...item, id: nextId(), appliedAt: today() }, ...state.applications],
        })),

      addInquiry: (item) =>
        set((state) => ({
          inquiries: [
            { ...item, id: nextId(), date: today(), status: '답변대기' },
            ...state.inquiries,
          ],
        })),

      addPost: (board, item) => {
        const id = nextId();
        set((state) => ({
          posts: {
            ...state.posts,
            [board]: [
              { ...item, id, date: today(), views: 0, mine: true },
              ...(state.posts[board] ?? []),
            ],
          },
        }));
        return id;
      },

      addPortfolio: (item) =>
        set((state) => ({
          portfolio: [{ ...item, id: nextId(), date: today() }, ...state.portfolio],
        })),

      issueCertificate: (completionId) =>
        set((state) =>
          state.certificates.includes(completionId)
            ? state
            : { certificates: [...state.certificates, completionId] },
        ),

      reset: () =>
        set({ applications: [], inquiries: [], posts: {}, portfolio: [], certificates: [] }),
    }),
    { name: 'yeonhwa-demo' },
  ),
);

/** 매 렌더 새 배열이 생기면 구독이 계속 갱신되므로 빈 배열은 고정한다 */
const EMPTY_POSTS: DemoPost[] = [];

/** 특정 게시판에 사용자가 쓴 글만 꺼낸다 */
export const useDemoPosts = (board: string) =>
  useDemoStore((state) => state.posts[board] ?? EMPTY_POSTS);
