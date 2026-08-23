# 연화마당 — 동국대학교 SW·AI 가치확산 플랫폼

2026 멋쟁이사자처럼 SW 공모전 FE

## 기술 스택

| 분류          | 기술                        | 비고                                  |
| ------------- | --------------------------- | ------------------------------------- |
| 언어          | TypeScript                  | strict 모드                           |
| 프레임워크    | React 19                    |                                       |
| 빌드 도구     | Vite 8                      |                                       |
| 패키지 매니저 | pnpm                        |                                       |
| 스타일링      | Emotion (`@emotion/styled`) | S닷 스타일링                          |
| 라우팅        | React Router DOM v7         | `createBrowserRouter` + 코드 스플리팅 |
| 서버 상태     | TanStack Query v5           |                                       |
| 전역 상태     | Zustand v5                  | 인증 상태 (persist)                   |
| 폼            | React Hook Form + Zod       | 신청·문의·회원가입                    |
| HTTP          | Axios                       | 공용 인스턴스 + 토큰 인터셉터         |
| API 목업      | MSW v2                      | 개발 환경 전용                        |
| 폰트          | Noto Sans KR Variable       | npm 셀프호스팅 (Figma 기준)           |

## 시작하기

```bash
pnpm install
cp .env.example .env   # 비워두면 MSW 목업이 응답
pnpm dev
```

> `pnpm` 이 없다면 `npm i -g pnpm` 으로 설치합니다.

### 스크립트

| 명령어         | 설명                     |
| -------------- | ------------------------ |
| `pnpm dev`     | 개발 서버 실행           |
| `pnpm build`   | 타입체크 + 프로덕션 빌드 |
| `pnpm preview` | 빌드 결과 미리보기       |
| `pnpm lint`    | ESLint 검사              |
| `pnpm format`  | Prettier 포맷팅          |

## 폴더 구조

```
public/
├── fonts/                  Pretendard (미사용, 보관)
└── mockServiceWorker.js    MSW 서비스워커
src/
├── apis/                   axios · queryClient · queryKeys · services
├── assets/
│   ├── images/             hero-bg, 활동 사진 (webp)
│   └── logos/              연화마당 · SW·AI 로고 (svg)
├── components/
│   ├── common/             Badge · Button · ContentCard · EmptyState · FilterChips
│   │                       · Form · Loading · Pagination · RequireAuth · SearchBar · Thumbnail
│   └── layout/             Header(GNB) · Footer · PageLayout · RootLayout
├── constants/              menu · contentPages · boardPages · images
├── hooks/                  useContentPage
├── mocks/                  handlers · browser · fixtures
├── pages/                  apply · auth · club · community · content · error
│                           · home · intro · mypage · prog
├── routes/                 paths · router
├── stores/                 useAuthStore
├── styles/                 theme · GlobalStyle · emotion.d.ts
└── types/                  공통 도메인 타입
```

## 설계 원칙

### 1. 메뉴는 한곳에서만 정의한다

`constants/menu.ts` 의 `MAIN_MENUS` 배열 하나를 GNB · 2Depth 탭바 · 푸터가 함께 읽습니다.
메뉴가 바뀌면 이 파일만 고치면 전 화면에 반영됩니다.

### 2. 같은 구조의 화면은 한 컴포넌트로 처리한다

| 컴포넌트                 | 담당 화면 수 | 설정 파일                   |
| ------------------------ | ------------ | --------------------------- |
| `ContentListPage/Detail` | 13           | `constants/contentPages.ts` |
| `BoardListPage/Detail`   | 8            | `constants/boardPages.ts`   |
| `MyRecordPage`           | 3            | 컴포넌트 내 CONFIG          |

새 목록 화면이 필요하면 설정 표에 항목만 추가하면 됩니다.

### 3. 배너와 탭바는 페이지가 신경 쓰지 않는다

`PageLayout` 이 현재 URL 로 1Depth 메뉴를 찾아 2Depth 탭바를 자동 구성합니다.
페이지는 `title` · `description` 과 본문만 넘깁니다.

```tsx
<PageLayout title="배움자료" description="...">
  {/* 본문 */}
</PageLayout>
```

### 4. 인증이 필요한 영역은 `RequireAuth` 로 감싼다

화면 전체를 리다이렉트하지 않고 본문만 안내로 대체해, 어떤 메뉴인지 알 수 있게 남깁니다.

## 스타일 가이드

### S닷 스타일링

스타일은 `*.styled.ts` 로 분리하고 `S` 네임스페이스로 import 합니다.
`Link` 로 렌더링할 요소는 `styled.a` + `as={Link}` 가 아니라 **`styled(Link)`** 로 선언합니다.
(Emotion 의 `as` prop 은 대상 컴포넌트의 props 타입을 넘겨받지 못합니다.)

### 디자인 토큰

색상 코드를 직접 쓰지 않고 `styles/theme.ts` 의 토큰만 사용합니다.

| 토큰         | 용도                                                 |
| ------------ | ---------------------------------------------------- |
| `colors`     | 의미 토큰 (primary · textPrimary · accent…)          |
| `typography` | Figma Heading/01~~08 · body/01~~03 프리셋            |
| `spacing`    | 4px 배수 스케일 (`x1`~`x24`)                         |
| `radius`     | sm · md · lg · xl · xxl · pill                       |
| `shadow`     | card · raised · dropdown                             |
| `zIndex`     | 겹침 순서 — 숫자를 직접 쓰지 말 것                   |
| `breakpoint` | mobile 480 · tablet 768 · laptop 1024 · desktop 1440 |
| `layout`     | 본문 폭 1344 · 헤더 높이 등 Figma 실측값             |

### 컴포넌트 셀렉터 금지

`${Card}:hover &` 같은 Emotion 컴포넌트 셀렉터는 `@emotion/babel-plugin` 이 필요합니다.
현재 플러그인을 쓰지 않으므로 `&:hover img` 처럼 태그 셀렉터로 작성합니다.

## API 목업 (MSW)

개발 환경에서 `/api/*` 요청을 MSW 가 가로챕니다. 실 서버가 준비되면
`.env` 의 `VITE_API_BASE_URL` 만 채우면 되고, 화면 코드는 수정하지 않습니다.

- 핸들러 : `src/mocks/handlers.ts`
- 목업 데이터 : `src/mocks/fixtures/`

## 이미지 추가하기

`src/assets/images/` 에 넣고 `constants/images.ts` 에 import 합니다.

- 카드 썸네일 : 16:9, 최소 1280×720 (webp 권장)
- 숏폼 : 9:16
- 사진이 없는 카드는 `Thumbnail` 이 브랜드 톤 플레이스홀더로 대체합니다.
