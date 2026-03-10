---
name: nextjs-codegen
description: |
  SOC_PMS Next.js 프로젝트의 코드 생성 스킬. 페이지, 컴포넌트, API 모듈, 타입, 스토어, 훅을 프로젝트 컨벤션에 맞게 일관되게 생성한다.
  이 스킬은 사용자가 새로운 페이지나 컴포넌트를 만들거나, API를 연결하거나, 새로운 도메인 모듈을 추가하려 할 때 사용한다.
  한국어/영어 모두 트리거된다: "페이지 만들어줘", "컴포넌트 생성", "API 연결", "타입 정의", "새 도메인 추가",
  "create page", "add component", "scaffold", "generate", "CRUD 만들어줘", "목록 페이지", "상세 페이지",
  "리스트 컴포넌트", "폼 컴포넌트", "스토어 만들어줘", "훅 만들어줘" 등.
  사용자가 이 프로젝트에서 코드를 생성하거나 새 기능을 추가하려는 의도가 보이면 반드시 이 스킬을 사용해야 한다.
---

# SOC_PMS Next.js Code Generator

이 스킬은 SOC_PMS 프로젝트의 기존 패턴과 100% 일관된 코드를 생성하기 위한 가이드이다.
코드를 생성하기 전에 반드시 이 스킬의 규칙을 따라야 한다.

## 프로젝트 개요

- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript (strict mode)
- **스타일링**: Tailwind CSS + Shadcn UI (new-york 스타일)
- **상태관리**: Zustand (전역) + useState/useCallback/useEffect (페이지)
- **API 클라이언트**: Axios 커스텀 래퍼 (`apiClient`)
- **서버 데이터**: TanStack Query v5 (선택적)
- **경로 별칭**: `@/*` → 프로젝트 루트

## 디렉토리 구조

새 코드를 생성할 때 반드시 아래 구조를 따른다:

```
app/{domain}/              ← 페이지 (App Router)
  layout.tsx               ← RoleGuard + Sidebar + Header
  page.tsx                 ← 메인 페이지
  [id]/page.tsx            ← 상세 페이지
  new/page.tsx             ← 등록 페이지 (또는 write/page.tsx)
  [id]/update/page.tsx     ← 수정 페이지

components/{domain}/       ← 도메인별 컴포넌트
components/ui/             ← 공용 UI (이미 존재, 새로 만들지 않음)

lib/api/{domain}Api.ts     ← API 모듈 (단일 파일이면 직접, 복잡하면 {domain}/ 폴더)
lib/types/{domain}.ts      ← 타입 정의
lib/constants/             ← 상수 (roles.ts에 권한 추가)
lib/utils/                 ← 유틸리티

store/                     ← Zustand 스토어 (필요시에만)
hooks/                     ← 커스텀 훅 (필요시에만)
```

## 핵심 생성 규칙

### 1. Layout (레이아웃)

모든 도메인 폴더에는 `layout.tsx`가 필요하다. 반드시 이 패턴을 따른다:

```tsx
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import RoleGuard from "@/components/auth/RoleGuard";
import { PAGE_PERMISSIONS } from "@/lib/constants/roles";

export default function DomainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const ALLOWED_ROLES = PAGE_PERMISSIONS.DOMAIN_KEY;

  return (
    <RoleGuard allowedRoles={ALLOWED_ROLES}>
      <Sidebar />
      <Header />
      <main>{children}</main>
    </RoleGuard>
  );
}
```

**주의사항:**
- `Sidebar`와 `Header`는 named import (`{ Sidebar }`, `{ Header }`)
- `RoleGuard`는 default import
- `PAGE_PERMISSIONS`에 새 도메인 키를 추가해야 한다 (`lib/constants/roles.ts`)
- layout.tsx에는 `"use client"` 를 붙이지 않는다

### 2. Page (페이지)

```tsx
"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
// 도메인 컴포넌트
import FeatureList from "@/components/{domain}/FeatureList";
// API
import { getFeatureList } from "@/lib/api/{domain}Api";
// 타입
import { FeatureListItem, FeatureFilter } from "@/lib/types/{domain}";
// UI 컴포넌트
import { Tabs } from "@/components/ui/Tabs";

function FeatureContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [data, setData] = useState<FeatureListItem[]>([]);
  const [filters, setFilters] = useState<FeatureFilter>({ page: 0, size: 9999 });

  const fetchData = useCallback(async () => {
    try {
      const response = await getFeatureList(filters);
      setData(response.list);
    } catch (err) {
      console.error("데이터 조회 실패:", err);
    }
  }, [filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="flex flex-col gap-4 p-4 transition-all duration-300 bg-white">
      <FeatureList data={data} />
    </div>
  );
}

export default function FeaturePage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <FeatureContent />
    </Suspense>
  );
}
```

**핵심 패턴:**
- `"use client"` 필수
- `useSearchParams()` 사용 시 반드시 `Suspense`로 감싼다
- 실제 로직은 내부 컴포넌트(`FeatureContent`)에, export default는 Suspense 래퍼
- 데이터 페칭: `useState` + `useCallback` + `useEffect` 패턴
- 탭이 있으면 URL 쿼리파라미터로 상태 관리: `?tab=TabName`

### 3. Component (컴포넌트)

리스트 컴포넌트는 반드시 Desktop(DataTable)과 Mobile(MobileCardList) 양쪽을 지원한다:

```tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/DataTable";
import { MobileCardList } from "@/components/ui/MobileCardList";
import { FeatureListItem } from "@/lib/types/{domain}";

interface FeatureListProps {
  data: FeatureListItem[];
}

export default function FeatureList({ data }: FeatureListProps) {
  const router = useRouter();

  const columns: Column<FeatureListItem>[] = [
    { header: "No", accessorKey: "rowNum", align: "center", width: "5%" },
    // ... 컬럼 정의
  ];

  const handleRowClick = (item: FeatureListItem) => {
    router.push(`/{domain}/${item.id}`);
  };

  return (
    <div className="space-y-0">
      {/* Desktop */}
      <div className="hidden lg:block bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <DataTable
          columns={columns}
          data={data}
          getRowId={(item) => item.id}
          onRowClick={handleRowClick}
        />
      </div>
      {/* Mobile */}
      <MobileCardList
        data={data}
        getItemId={(item) => item.id}
        onCardClick={handleRowClick}
        emptyMessage="검색 결과가 없습니다."
        renderHeader={(item) => (
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
          </div>
        )}
        getFields={(item) =>
          columns.slice(1).map((col) => ({
            label: col.header,
            value: col.render
              ? col.render(item[col.accessorKey], item)
              : (item[col.accessorKey] as React.ReactNode),
            colSpan: col.cardColSpan,
          }))
        }
      />
    </div>
  );
}
```

**주의사항:**
- `MobileCardList`는 자동으로 `lg:hidden` 적용 (alwaysVisible 제외)
- Desktop은 `hidden lg:block`으로 감싼다
- Column의 `render` 함수: `(value: any, item: T) => ReactNode`
- `cardColSpan`으로 모바일 그리드 span 제어

### 4. API Module (API 모듈)

> 상세 패턴은 `references/patterns.md`의 "API Module" 섹션 참조

```tsx
import { apiClient } from "@/lib/api-client";
import { FeatureListItem, FeatureFilter } from "@/lib/types/{domain}";

interface SpringPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

function buildParams(params: Record<string, any>): string {
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, value.toString());
    }
  });
  return queryParams.toString();
}

// GET - 목록 조회
export async function getFeatureList(filter: FeatureFilter): Promise<PageResponse<FeatureListItem>> {
  try {
    const query = buildParams({ ...filter });
    const response = await apiClient.get<SpringPage<FeatureListItem>>(`/api/{domain}?${query}`);
    return { list: response.content || [], totalElements: response.totalElements || 0 };
  } catch (error) {
    console.error("목록 조회 실패:", error);
    return { list: [], totalElements: 0 };
  }
}

// POST - 등록 (messageUse로 성공 메시지 자동 표시)
export async function createFeature(data: FeatureRequest): Promise<boolean> {
  try {
    await apiClient.post(`/api/{domain}`, data, { messageUse: true });
    return true;
  } catch (error) {
    console.error("등록 실패:", error);
    return false;
  }
}
```

**핵심 규칙:**
- `apiClient`는 `@/lib/api-client`에서 import (axios 직접 사용 금지)
- 응답은 인터셉터가 `ApiResponse<T>.data`를 자동 언래핑하므로, 반환값은 바로 `T`
- POST/PUT/DELETE에 `{ messageUse: true }` 전달하면 성공 시 alert 자동 표시
- 에러 시 `console.error` + 안전한 기본값 반환 (빈 배열, false 등)
- Spring Boot 페이징: `SpringPage<T>` 구조 사용

### 5. Type Definition (타입 정의)

> 상세 패턴은 `references/patterns.md`의 "Type Definition" 섹션 참조

4가지 타입을 분리한다:
- `{Feature}ListItem`: 목록 조회 응답
- `{Feature}Detail` 또는 `{Feature}Response`: 상세 조회 응답
- `{Feature}Request`: 등록/수정 요청 바디
- `{Feature}Filter`: 필터/검색 조건

모든 필터에는 `page?: number`와 `size?: number`를 포함한다.

### 6. Styling (스타일링)

- **Tailwind CSS만 사용** (CSS modules, styled-components 사용 금지)
- 조건부 클래스: `cn()` 유틸리티 (`@/lib/utils`)
- 반응형: `hidden lg:block` (데스크톱) / `lg:hidden` (모바일)
- 테마 색상: `brand-primary`, `brand-secondary`, `brand-accent`, `brand-dark`, `brand-bg`
- 상태 색상: `status-active`, `status-pending`, `status-closed`, `status-risk`
- 아이콘: `lucide-react` 라이브러리

### 7. State Management (상태 관리)

- **전역 상태** (Zustand):
  - `useAuthStore`: 로그인 사용자 정보 (`user.roleCode`, `user.userId` 등)
  - `useCodeStore`: 공통코드 데이터 (드롭다운 옵션). `codes.{codeName}`으로 접근
  - `useLoadingStore`: 글로벌 로딩 (API 인터셉터가 자동 관리)
- **페이지 상태**: `useState` + `useCallback` + `useEffect`
- **드롭다운 옵션**: `useCodeStore`의 `codes`에서 가져온다

### 8. Auth & Roles (인증/권한)

새 도메인 추가 시 `lib/constants/roles.ts`에 권한을 등록한다:

```tsx
// PAGE_PERMISSIONS에 추가
export const PAGE_PERMISSIONS = {
  // ... 기존 항목들
  NEW_DOMAIN: ALL_ACCESS,  // 또는 ADMIN_PMO 등
};

// FEATURE_PERMISSIONS에 추가
export const FEATURE_PERMISSIONS = {
  // ... 기존 항목들
  NEW_DOMAIN: {
    WRITE: ADMIN_PMO,
    READ: ALL_ACCESS,
    DELETE: ADMIN_PMO,
    UPDATE: ADMIN_PMO,
  },
};
```

## 사용 가능한 UI 컴포넌트

> 상세 Props는 `references/ui-components.md` 참조

| 컴포넌트 | Import | 용도 |
|----------|--------|------|
| `DataTable<T>` | `@/components/ui/DataTable` | 데스크톱 테이블 (named export) |
| `Column<T>` | `@/components/ui/DataTable` | 컬럼 타입 (named export) |
| `MobileCardList<T>` | `@/components/ui/MobileCardList` | 모바일 카드 리스트 (named export) |
| `Tabs` | `@/components/ui/Tabs` | 탭 네비게이션 (named export) |
| `SelectBox` | `@/components/ui/SelectBox` | 드롭다운 (default export) |
| `toSelectOptions()` | `@/components/ui/SelectBox` | 데이터→옵션 변환 (named export) |
| `Modal` | `@/components/ui/Modal` | 모달 다이얼로그 |
| `Button` | `@/components/ui/Button` | 버튼 |
| `Textbox` | `@/components/ui/Textbox` | 텍스트 입력 |
| `DatePicker` | `@/components/ui/DatePicker` | 날짜 선택 |
| `Pagination` | `@/components/ui/Pagination` | 페이지네이션 |
| `FormLayout` | `@/components/ui/FormLayout` | 폼 레이아웃 |
| `Badge` | `@/components/ui/Badge` | 상태 뱃지 |
| `FileManager` | `@/components/common/FileManager` | 파일 업로드/다운로드 |
| `FilterGroup` | `@/components/pmo/FilterGroup` | 필터 그룹 (desktop/mobile variant) |

## Import 순서 컨벤션

```tsx
// 1. React / Next.js
import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// 2. 도메인 컴포넌트
import FeatureList from "@/components/{domain}/FeatureList";

// 3. API 함수
import { getFeatureList } from "@/lib/api/{domain}Api";

// 4. 타입
import { FeatureListItem } from "@/lib/types/{domain}";

// 5. 스토어 / 훅
import { useCodeStore } from "@/store/useCodeStore";
import { hasRole } from "@/lib/constants/roles";

// 6. UI 컴포넌트
import { Tabs } from "@/components/ui/Tabs";
import { DataTable, Column } from "@/components/ui/DataTable";

// 7. 유틸리티
import { cn } from "@/lib/utils";
```

## 새 도메인 추가 체크리스트

새로운 도메인(예: "예산관리")을 추가할 때 아래 파일들을 모두 생성/수정한다:

1. `lib/types/{domain}.ts` — 타입 정의
2. `lib/api/{domain}Api.ts` — API 모듈
3. `lib/constants/roles.ts` — PAGE_PERMISSIONS, FEATURE_PERMISSIONS 추가
4. `app/{domain}/layout.tsx` — 레이아웃
5. `app/{domain}/page.tsx` — 메인 페이지
6. `components/{domain}/FeatureList.tsx` — 리스트 컴포넌트
7. (필요시) `app/{domain}/[id]/page.tsx` — 상세 페이지
8. (필요시) `app/{domain}/new/page.tsx` — 등록 페이지

각 파일은 이 스킬에 정의된 패턴을 **정확히** 따라야 한다.
