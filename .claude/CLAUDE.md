# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SOC_PMS는 사내 프로젝트 및 인력 관리 시스템(PMS)의 프론트엔드이다.
Next.js 15 App Router + TypeScript strict mode 기반이며, Spring Boot 백엔드(localhost:8080)와 Next.js rewrite로 통신한다.

## Jira

- 작업 대상 프로젝트: three 스페이스만 사용
- 프로젝트 키: THREE
- 다른 프로젝트는 절대 건드리지 말 것
- 이슈 생성/수정은 반드시 THREE 프로젝트에서만 수행

## Commands

```bash
npm run dev          # 개발 서버 실행
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버 실행
npm run lint         # ESLint 검사
npm run test         # Vitest 워치 모드
npm run test:run     # Vitest 단일 실행 (CI용)
npx vitest run path/to/file.test.ts   # 특정 파일 테스트
```

## Code Conventions

### 필수 규칙

- TypeScript 사용, 모든 타입 명확히 명시. **`any` 사용 절대 금지**
- 컴포넌트 작성 시 상단에 역할 설명 주석 (최대 3줄)
- 재사용 가능한 소스는 컴포넌트화하여 재사용
- 사용하지 않는 import, 변수 남기지 않기

### 명명 규칙

- **파일명**: 일반 파일은 `kebab-case.ts`, 컴포넌트는 `PascalCase.tsx`
- **폴더명**: 소문자 하이픈 (`user-management/`), 단수형 권장
- **변수**: camelCase. boolean은 `is`, `has`, `should` 접두사
- **함수**: camelCase, 동사로 시작 (`getUserData()`, `handleSubmit()`)
- **상수**: UPPER_SNAKE_CASE (`MAX_COUNT`, `API_BASE_URL`)
- **타입/인터페이스**: PascalCase. `I` 접두사 지양

### 커밋 메시지

```
type: subject
```

타입: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

### Git 브랜치

```bash
git checkout -b feature/이슈번호-기능명
```

GitLab 기반. MR 제목: `[#이슈번호] 작업 내용`, 최소 1명 Approve 후 merge.

## Architecture

### 디렉토리 구조

```
app/                    # App Router 페이지 (/, /board, /pmo, /sales, /report, /status, /contractManage, /member, /signup)
components/
  auth/                 # AuthProvider, RoleGuard
  layout/               # Sidebar, Header, Login
  providers/            # QueryProvider
  ui/                   # 공통 UI (FormLayout, DataTable, Button 등)
  common/               # 공통 비즈니스 컴포넌트
  [feature]/            # 도메인별 컴포넌트 (pmo, sales, report 등)
lib/
  api/                  # 도메인별 API 함수 (code.ts, contractApi.ts, pmo/, member/, report/, status.ts)
  api-client.ts         # Axios 래퍼 (인터셉터, 토큰 갱신, 로딩, 캐시 무효화)
  queryClient.ts        # TanStack Query 설정 (staleTime 5분, refetchOnWindowFocus: false)
  hooks/                # useCode, useCodes (공통코드 페칭 훅)
  types/                # 도메인별 타입 정의
  utils/                # 유틸 함수, 데이터 매퍼
  constants/            # 역할, 권한, 상수 (roles.ts)
store/                  # Zustand (useAuthStore, useLoadingStore, useServerStatusStore)
middleware.ts           # 라우트 가드 (쿠키 기반 인증)
```

### 핵심 데이터 흐름

**API 호출**: 항상 `lib/api-client.ts`의 `apiClient` 래퍼를 사용한다 (axios 직접 사용 X).

- 백엔드 응답은 `ApiResponse<T>` 구조 → 인터셉터가 자동으로 `data` 추출
- 성공 토스트는 `messageUse: true` 옵션으로 제어
- mutation(POST/PUT/DELETE) 시 `PATTERN_TO_QUERY_KEYS` 매핑에 따라 React Query 캐시 자동 무효화

```typescript
// lib/api/ 하위에 API 함수 작성
export const projectList = async (params: ProjectFilter) => {
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "")
      queryParams.append(key, value.toString());
  });
  return await apiClient.get(`/api/pmo/project?${queryParams.toString()}`);
};
```

### 타입 3분리 패턴

도메인별로 `lib/types/`에 세 종류의 타입을 분리한다:

- **Response** — 백엔드 API 응답 DTO
- **FormData** — 프론트 폼 상태 (Date 객체, 콤마 포맷 숫자 등)
- **Request** — API 요청 body

`lib/utils/projectDataMapper.ts`에서 `mapDetailToForm()`, `mapFormToRequest()`로 변환.

### 공통코드(드롭다운) 패턴

셀렉트/드롭다운 옵션은 `useCode`/`useCodes` 훅을 사용한다:

```typescript
const { data: users = [] } = useCode("users");
const { users, clients, salesStep } = useCodes([
  "users",
  "clients",
  "salesStep",
]);
```

- 쿼리 키: `["codes", keyName]`
- `lib/api/code.ts`의 `CODE_ENDPOINTS`에 엔드포인트 매핑
- 백엔드 `{name, code}` → 프론트 `{label, value}` 자동 변환

### 캐시 무효화 전략

`lib/api-client.ts`의 `PATTERN_TO_QUERY_KEYS`:

```typescript
"/api/member"  → ["users", "salesUser", "pmUser", "plUser", "pmoUser", "emp"]
"/api/project" → ["projectNames", "projectVrbNames"]
"/api/client"  → ["clients"]
"/api/code"    → []  // 빈 배열 = 모든 코드 쿼리 무효화
```

### 폼 처리

react-hook-form 미사용. 커스텀 `useFormState` 훅 사용:

```typescript
const {
  formData,
  handleChange,
  handleDateChange,
  setFieldValue,
  handleSubmit,
} = useFormState(
  initialValues,
  initialData,
  onSubmit,
  onCancel,
  mode,
  validationRules,
);
```

폼 UI는 `components/ui/FormLayout.tsx`의 컴포넌트 조합:
`FormTable` > `FormGroup` > `FormRow` > `FormItem` (colspan 지원)

### 테이블

`DataTable` (`components/ui/DataTable.tsx`):

- `Column<T>` 인터페이스로 컬럼 정의 (header, accessorKey, render, width, align)
- 행 확장(expand), 모바일 카드 전환 지원
- `DynamicTable` — 프로젝트 폼 내 멤버/매입/청구 테이블용

## Authentication & Authorization

### 인증 흐름

1. 로그인 → `/api/auth/public/login` POST → 백엔드가 HttpOnly 쿠키로 토큰 설정
2. `AuthProvider`가 앱 시작 시 `/api/auth/me`로 세션 복원
3. `middleware.ts`가 쿠키 기반 라우트 가드
4. 401 시 `/api/auth/refresh`로 토큰 갱신 (동시 요청 큐잉)
5. 갱신 실패 시 강제 로그아웃

### 역할 체계 (`lib/constants/roles.ts`)

```
ROLES: ADMIN, PMO, PM, PL, SALES, BM, USER
```

페이지 권한:

- 전체 접근: BOARD, PMO, REPORT, STATUS, CONTRACT
- 제한: MEMBER(ADMIN, BM), SALES(ADMIN, PMO, SALES, BM)

기능 권한: `FEATURE_PERMISSIONS`로 CRUD별 역할 제어, `hasRole()`로 체크, `RoleGuard` 컴포넌트로 UI 보호.

## Styling

- Tailwind CSS 유틸리티 클래스만 사용 (CSS 모듈, styled-components X)
- `cn()` 함수로 조건부 클래스 병합 (`clsx` + `tailwind-merge`)
- Shadcn UI CSS 변수 테마 (HSL), 클래스 기반 다크모드
- 커스텀 색상: `brand-primary`/`brand-secondary` (인디고), 상태 색상 `active`/`pending`/`closed`/`risk`
- 반응형: `md:` (태블릿), `lg:`/`xl:` (데스크톱), 사이드바 마진 `md:ml-20 xl:ml-40`
- 경로 별칭: `@/*` → 프로젝트 루트

## Zustand Stores

```typescript
useAuthStore(); // user, isInitialized, setLogin, setLogout
useLoadingStore(); // isLoading, increase, decrease (카운터 기반, 동시 요청)
useServerStatusStore(); // isServerDown, setServerDown
```

## Adding New Features Checklist

1. `lib/types/`에 Response, FormData, Request 타입 정의
2. `lib/api/`에 API 함수 작성 (`apiClient` 사용)
3. `components/[feature]/`에 컴포넌트 작성 (상단 주석 필수)
4. `app/[feature]/page.tsx`에 페이지 라우트 생성
5. 공통코드 필요 시 `lib/api/code.ts`의 `CODE_ENDPOINTS`에 추가
6. 권한 필요 시 `lib/constants/roles.ts`에 권한 매핑 추가
7. 캐시 무효화 필요 시 `PATTERN_TO_QUERY_KEYS`에 패턴 추가

## Key Utilities (`lib/utils/`)

- `cn(...classes)` — Tailwind 클래스 병합
- `formatDate(date)` — Date → "YYYY-MM-DD"
- `parseNumberFromComma(str)` / `formatNumberWithComma(num)` — 콤마 숫자 변환
- `mapDetailToForm(response)` / `mapFormToRequest(formData)` — API ↔ 폼 데이터 변환
- `generateGroupId()` — 임시 그룹 ID 생성
