/** TanStack Query 키를 한곳에서 관리한다. 무효화 범위를 예측 가능하게 유지하기 위함 */
export const queryKeys = {
  home: {
    ongoing: ['home', 'ongoing'] as const,
    tailored: ['home', 'tailored'] as const,
    news: (kind: string) => ['home', 'news', kind] as const,
  },
  contents: {
    list: (category: string, params: Record<string, unknown>) =>
      ['contents', category, params] as const,
    detail: (category: string, id: string) => ['contents', category, 'detail', id] as const,
  },
  programs: {
    list: (params: Record<string, unknown>) => ['programs', params] as const,
    detail: (id: string) => ['programs', 'detail', id] as const,
  },
  posts: {
    list: (board: string, params: Record<string, unknown>) => ['posts', board, params] as const,
    detail: (board: string, id: string) => ['posts', board, 'detail', id] as const,
  },
} as const;
