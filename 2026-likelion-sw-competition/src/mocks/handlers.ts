import { delay, http, HttpResponse } from 'msw';
import { CONTENTS } from './fixtures/content';
import { NEWS_ITEMS, ONGOING_PROGRAMS, TAILORED_TARGETS } from './fixtures/home';
import { NOTICES, PROGRAMS, QNA_POSTS, STORY_POSTS, TALK_POSTS } from './fixtures/program';
import type { ContentItem, PageResult, Post } from '@/types';

const API = '*/api';

/** 검색·필터·페이지네이션을 한 번에 처리하는 목록 헬퍼 */
const paginate = <T>(items: T[], page: number, size: number): PageResult<T> => ({
  items: items.slice((page - 1) * size, page * size),
  total: items.length,
  page,
  size,
});

const readListParams = (url: URL) => ({
  page: Number(url.searchParams.get('page') ?? 1),
  size: Number(url.searchParams.get('size') ?? 9),
  category: url.searchParams.get('category') ?? '',
  keyword: (url.searchParams.get('keyword') ?? '').trim(),
  sort: url.searchParams.get('sort') ?? 'latest',
});

const filterContents = (
  list: ContentItem[],
  { category, keyword, sort }: { category: string; keyword: string; sort: string },
) => {
  let result = list;
  if (category) result = result.filter((item) => item.category === category);
  if (keyword) result = result.filter((item) => item.title.includes(keyword));
  if (sort === 'views') result = [...result].sort((a, b) => b.views - a.views);
  return result;
};

/** 보리마당 게시판별 목업 소스. 없는 게시판은 공지사항으로 떨어진다 */
const BOARD_SOURCES: Record<string, Post[]> = {
  notice: NOTICES,
  story: STORY_POSTS,
  qna: QNA_POSTS,
  talk: TALK_POSTS,
};

const filterPosts = (
  list: Post[],
  { keyword, category, sort }: { keyword: string; category: string; sort: string },
) => {
  let result = keyword ? list.filter((post) => post.title.includes(keyword)) : list;

  // 묻고답하기 필터 : 공지 / 답변완료 / 질문(=공지가 아닌 나머지)
  if (category === '공지') result = result.filter((post) => post.pinned);
  else if (category === '답변완료') result = result.filter((post) => post.status === '답변완료');
  else if (category === '질문') result = result.filter((post) => !post.pinned);
  // 보리이야기·소통마당 분류 탭은 글의 category 로 거른다
  else if (category) result = result.filter((post) => post.category === category);

  if (sort === 'views') result = [...result].sort((a, b) => b.views - a.views);

  // 고정 공지를 항상 최상단으로
  return [...result].sort((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false));
};

export const handlers = [
  // ── 홈 ──
  http.get(`${API}/home/ongoing`, async () => {
    await delay(120);
    return HttpResponse.json(ONGOING_PROGRAMS);
  }),
  http.get(`${API}/home/tailored`, async () => {
    await delay(80);
    return HttpResponse.json(TAILORED_TARGETS);
  }),
  http.get(`${API}/home/news`, async ({ request }) => {
    await delay(120);
    const kind = new URL(request.url).searchParams.get('kind') ?? '';
    const items = kind ? NEWS_ITEMS.filter((item) => item.kind === kind) : NEWS_ITEMS;
    return HttpResponse.json(items);
  }),

  // ── 콘텐츠 목록 (공덕나눔 · 결실마당 · 연등모임 공통) ──
  http.get(`${API}/contents/:category`, async ({ params, request }) => {
    await delay(150);
    const category = String(params.category);
    const list = CONTENTS[category];
    if (!list) return HttpResponse.json({ message: '없는 카테고리입니다.' }, { status: 404 });

    const query = readListParams(new URL(request.url));
    const filtered = filterContents(list, query);
    return HttpResponse.json(paginate(filtered, query.page, query.size));
  }),

  http.get(`${API}/contents/:category/:contentId`, async ({ params }) => {
    await delay(150);
    const list = CONTENTS[String(params.category)] ?? [];
    const item = list.find((content) => content.id === Number(params.contentId));
    if (!item) return HttpResponse.json({ message: '없는 콘텐츠입니다.' }, { status: 404 });
    return HttpResponse.json(item);
  }),

  // ── 프로그램 ──
  http.get(`${API}/programs`, async ({ request }) => {
    await delay(150);
    const url = new URL(request.url);
    const status = url.searchParams.get('status') ?? '';
    const target = url.searchParams.get('target') ?? '';
    const keyword = (url.searchParams.get('keyword') ?? '').trim();

    let list = PROGRAMS;
    if (status) list = list.filter((program) => program.status === status);
    if (target) list = list.filter((program) => program.target === target);
    if (keyword) list = list.filter((program) => program.title.includes(keyword));

    return HttpResponse.json(list);
  }),

  http.get(`${API}/programs/:programId`, async ({ params }) => {
    await delay(150);
    const program = PROGRAMS.find((item) => item.id === Number(params.programId));
    if (!program) return HttpResponse.json({ message: '없는 프로그램입니다.' }, { status: 404 });
    return HttpResponse.json(program);
  }),

  http.post(`${API}/programs/:programId/apply`, async () => {
    await delay(400);
    return HttpResponse.json({ applyNo: `A2026-${Math.floor(Math.random() * 9000) + 1000}` });
  }),

  // ── 보리마당 게시판 ──
  http.get(`${API}/posts/:board`, async ({ params, request }) => {
    await delay(150);
    const board = String(params.board);
    const source = BOARD_SOURCES[board] ?? NOTICES;
    const { page, size, keyword, category, sort } = readListParams(new URL(request.url));
    return HttpResponse.json(
      paginate(filterPosts(source, { keyword, category, sort }), page, size || 8),
    );
  }),

  http.get(`${API}/posts/:board/:postId`, async ({ params }) => {
    await delay(150);
    const source = BOARD_SOURCES[String(params.board)] ?? NOTICES;
    const post = source.find((item) => item.id === Number(params.postId));
    if (!post) return HttpResponse.json({ message: '없는 게시글입니다.' }, { status: 404 });
    return HttpResponse.json(post);
  }),

  http.post(`${API}/posts/:board`, async () => {
    await delay(400);
    return HttpResponse.json({ id: Date.now() }, { status: 201 });
  }),

  // ── 인증 ──
  http.post(`${API}/auth/login`, async ({ request }) => {
    await delay(400);
    const { loginId } = (await request.json()) as { loginId: string };
    if (!loginId) {
      return HttpResponse.json({ message: '아이디를 입력해 주세요.' }, { status: 400 });
    }
    // 아이디가 admin 으로 시작하면 관리자로 로그인한다 (운영관리 화면 확인용)
    const isAdmin = loginId.startsWith('admin');
    return HttpResponse.json({
      accessToken: 'mock-access-token',
      user: {
        id: loginId,
        name: isAdmin ? '김철수' : '홍길동',
        affiliation: isAdmin ? '운영팀' : '대학생',
        role: isAdmin ? 'admin' : 'member',
      },
    });
  }),

  http.post(`${API}/auth/signup`, async () => {
    await delay(500);
    return HttpResponse.json({ ok: true }, { status: 201 });
  }),

  // ── 문의 ──
  http.post(`${API}/inquiries`, async () => {
    await delay(400);
    return HttpResponse.json({ id: Date.now() }, { status: 201 });
  }),
];
