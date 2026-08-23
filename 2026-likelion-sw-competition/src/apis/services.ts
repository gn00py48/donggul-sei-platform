import { axiosInstance } from './axiosInstance';
import type {
  ContentItem,
  NewsItem,
  OngoingProgram,
  PageResult,
  Post,
  Program,
  TailoredTarget,
} from '@/types';

export interface ListParams {
  page?: number;
  size?: number;
  category?: string;
  keyword?: string;
  sort?: 'latest' | 'views';
}

// ── 홈 ──
export const getOngoingPrograms = () =>
  axiosInstance.get<OngoingProgram[]>('/home/ongoing').then((res) => res.data);

export const getTailoredTargets = () =>
  axiosInstance.get<TailoredTarget[]>('/home/tailored').then((res) => res.data);

export const getNews = (kind: string) =>
  axiosInstance.get<NewsItem[]>('/home/news', { params: { kind } }).then((res) => res.data);

// ── 콘텐츠 (공덕나눔 · 결실마당 · 연등모임) ──
export const getContents = (category: string, params: ListParams) =>
  axiosInstance
    .get<PageResult<ContentItem>>(`/contents/${category}`, { params })
    .then((res) => res.data);

export const getContentDetail = (category: string, contentId: string) =>
  axiosInstance.get<ContentItem>(`/contents/${category}/${contentId}`).then((res) => res.data);

// ── 프로그램 ──
export const getPrograms = (params: { status?: string; target?: string; keyword?: string }) =>
  axiosInstance.get<Program[]>('/programs', { params }).then((res) => res.data);

export const getProgramDetail = (programId: string) =>
  axiosInstance.get<Program>(`/programs/${programId}`).then((res) => res.data);

export const applyProgram = (programId: string, payload: Record<string, unknown>) =>
  axiosInstance
    .post<{ applyNo: string }>(`/programs/${programId}/apply`, payload)
    .then((res) => res.data);

// ── 게시판 ──
export const getPosts = (board: string, params: ListParams) =>
  axiosInstance.get<PageResult<Post>>(`/posts/${board}`, { params }).then((res) => res.data);

export const getPostDetail = (board: string, postId: string) =>
  axiosInstance.get<Post>(`/posts/${board}/${postId}`).then((res) => res.data);

export const createPost = (board: string, payload: Record<string, unknown>) =>
  axiosInstance.post<{ id: number }>(`/posts/${board}`, payload).then((res) => res.data);

// ── 인증 ──
export interface LoginResponse {
  accessToken: string;
  user: { id: string; name: string; affiliation: string; role: 'member' | 'admin' };
}

export const login = (payload: { loginId: string; password: string }) =>
  axiosInstance.post<LoginResponse>('/auth/login', payload).then((res) => res.data);

export const signup = (payload: Record<string, unknown>) =>
  axiosInstance.post('/auth/signup', payload).then((res) => res.data);

// ── 문의 ──
export const createInquiry = (payload: Record<string, unknown>) =>
  axiosInstance.post('/inquiries', payload).then((res) => res.data);
