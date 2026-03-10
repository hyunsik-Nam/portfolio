# SOC_PMS 코드 패턴 상세 레퍼런스

이 문서는 SKILL.md에서 참조하는 상세 코드 패턴을 정의한다.

## 목차

1. [API Module 상세 패턴](#api-module-상세-패턴)
2. [Type Definition 상세 패턴](#type-definition-상세-패턴)
3. [Form 페이지 패턴](#form-페이지-패턴)
4. [상세 페이지 패턴](#상세-페이지-패턴)
5. [탭 페이지 패턴](#탭-페이지-패턴)
6. [Zustand Store 패턴](#zustand-store-패턴)
7. [데이터 변환 유틸리티 패턴](#데이터-변환-유틸리티-패턴)

---

## API Module 상세 패턴

실제 프로젝트의 `lib/api/contractApi.ts`를 기반으로 한 전체 CRUD 패턴:

```tsx
// ============================================================
// {도메인명} API
// ============================================================
import { apiClient } from "@/lib/api-client";
import {
  FeatureListItem,
  FeatureDetail,
  FeatureRequest,
  FeatureFilter,
  PageResponse,
} from "@/lib/types/{domain}";

// ============================================================
// Spring Page 응답 구조 (각 API 파일마다 선언)
// ============================================================
interface SpringPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

// 페이지 응답 변환 헬퍼
function toPageResponse<T>(page: SpringPage<T>): PageResponse<T> {
  return {
    list: page.content,
    totalElements: page.totalElements,
    totalPages: page.totalPages,
    page: page.number,
    size: page.size,
  };
}

// 쿼리 파라미터 빌드 헬퍼
function buildParams(params: Record<string, any>): string {
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, value.toString());
    }
  });
  return queryParams.toString();
}

// ============================================================
// 목록 조회 API
// ============================================================

/**
 * 목록 조회
 * Backend: GET /api/{domain}
 */
export async function getFeatureList(
  filter: FeatureFilter,
): Promise<PageResponse<FeatureListItem>> {
  try {
    const query = buildParams({
      keyword: filter.keyword,
      status: filter.status,
      page: filter.page,
      size: filter.size || 10,
    });
    const response = await apiClient.get<SpringPage<FeatureListItem>>(
      `/api/{domain}?${query}`,
    );
    return toPageResponse(response);
  } catch (error) {
    console.error("{도메인} 목록 조회 실패:", error);
    return { list: [], totalElements: 0, totalPages: 0, page: 0, size: 10 };
  }
}

// ============================================================
// 상세 조회 API
// ============================================================

/**
 * 상세 조회
 * Backend: GET /api/{domain}/{id}
 */
export async function getFeatureDetail(
  id: string,
): Promise<FeatureDetail | null> {
  try {
    return await apiClient.get<FeatureDetail>(`/api/{domain}/${id}`);
  } catch (error) {
    console.error("{도메인} 상세 조회 실패:", error);
    return null;
  }
}

// ============================================================
// 등록 API
// ============================================================

/**
 * 신규 등록
 * Backend: POST /api/{domain}
 */
export async function createFeature(
  data: FeatureRequest,
): Promise<boolean> {
  try {
    await apiClient.post(`/api/{domain}`, data, { messageUse: true });
    return true;
  } catch (error) {
    console.error("{도메인} 등록 실패:", error);
    return false;
  }
}

// ============================================================
// 수정 API
// ============================================================

/**
 * 수정
 * Backend: PUT /api/{domain}/{id} (또는 PATCH)
 */
export async function updateFeature(
  id: string,
  data: FeatureRequest,
): Promise<boolean> {
  try {
    await apiClient.put(`/api/{domain}/${id}`, data, { messageUse: true });
    return true;
  } catch (error) {
    console.error("{도메인} 수정 실패:", error);
    return false;
  }
}

// ============================================================
// 삭제 API
// ============================================================

/**
 * 삭제
 * Backend: DELETE /api/{domain}/{id}
 */
export async function deleteFeature(id: string): Promise<boolean> {
  try {
    await apiClient.delete(`/api/{domain}/${id}`, { messageUse: true });
    return true;
  } catch (error) {
    console.error("{도메인} 삭제 실패:", error);
    return false;
  }
}
```

### API 주의사항

- `apiClient`의 응답 인터셉터가 `ApiResponse<T>.data`를 자동 언래핑한다
- 따라서 `apiClient.get<T>(url)`의 반환값은 `T` 타입이다 (AxiosResponse가 아님)
- `messageUse: true` → POST/PUT/DELETE 성공 시 서버의 message를 `alert()`로 표시
- `apiClient.post(url, data, config)` 형태 (config는 3번째 인자)
- `apiClient.delete(url, config)` 형태 (config는 2번째 인자)

---

## Type Definition 상세 패턴

실제 프로젝트의 `lib/types/contract.ts`를 기반:

```tsx
// ============================================================
// {도메인명} 타입 정의
// ============================================================

/**
 * 목록 필터
 */
export interface FeatureFilter {
  status?: string;
  keyword?: string;
  page?: number;
  size?: number;
}

/**
 * 공통 페이지 응답
 */
export interface PageResponse<T> {
  list: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}

/**
 * 목록 아이템 (1 Depth)
 */
export interface FeatureListItem {
  rowNum: number;        // 순번 (백엔드에서 제공)
  id: string;            // PK
  // ... 필드들 (백엔드 응답과 일치)
}

/**
 * 상세 응답
 */
export interface FeatureDetail {
  id: string;
  // ... 상세 필드들
}

/**
 * 등록/수정 요청
 */
export interface FeatureRequest {
  // ... 요청 바디 필드 (id 제외)
}

/**
 * 폼 데이터 (UI 상태용, Request와 다를 수 있음)
 */
export interface FeatureFormData {
  // ... 폼 필드들 (문자열 위주, 숫자도 문자열로)
}
```

### 타입 규칙

- 인터페이스 이름: `PascalCase`
- 목록 아이템에는 항상 `rowNum: number` 포함 (백엔드가 제공)
- 날짜는 `string` 타입 (`"2024-01-15"` 형식)
- 금액은 `number` 타입
- 하위 데이터: 배열 필드에 `?` (optional) 부여 (`manages?: ManageItem[]`)
- 주석으로 한글 필드명을 기입한다

---

## Form 페이지 패턴

등록/수정 페이지의 공통 패턴:

```tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCodeStore } from "@/store/useCodeStore";
import { createFeature } from "@/lib/api/{domain}Api";
import { FeatureRequest, FeatureFormData } from "@/lib/types/{domain}";
import SelectBox from "@/components/ui/SelectBox";
import { Textbox } from "@/components/ui/Textbox";
import { Button } from "@/components/ui/Button";

const initialFormData: FeatureFormData = {
  name: "",
  status: "",
  // ...
};

export default function FeatureCreatePage() {
  const router = useRouter();
  const { codes } = useCodeStore();
  const [formData, setFormData] = useState<FeatureFormData>(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    // 필수 값 검증
    if (!formData.name) {
      alert("이름을 입력해주세요.");
      return;
    }

    const request: FeatureRequest = {
      name: formData.name,
      status: formData.status,
      amount: Number(formData.amount), // 문자열→숫자 변환
    };

    const success = await createFeature(request);
    if (success) {
      router.push("/{domain}");
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-white">
      <h2 className="text-xl font-bold">신규 등록</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Textbox
          label="이름"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <SelectBox
          label="상태"
          name="status"
          value={formData.status}
          options={codes.statuses || []}
          onChange={handleChange}
          placeholder="선택"
        />
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => router.back()}>
          취소
        </Button>
        <Button onClick={handleSubmit}>등록</Button>
      </div>
    </div>
  );
}
```

---

## 상세 페이지 패턴

```tsx
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getFeatureDetail } from "@/lib/api/{domain}Api";
import { FeatureDetail } from "@/lib/types/{domain}";

export default function FeatureDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [detail, setDetail] = useState<FeatureDetail | null>(null);

  useEffect(() => {
    if (id) {
      getFeatureDetail(id).then(setDetail);
    }
  }, [id]);

  if (!detail) return <div className="p-4">Loading...</div>;

  return (
    <div className="flex flex-col gap-4 p-4 bg-white">
      <h2 className="text-xl font-bold">{detail.name}</h2>
      {/* 상세 내용 */}
    </div>
  );
}
```

---

## 탭 페이지 패턴

여러 탭이 있는 페이지:

```tsx
"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs } from "@/components/ui/Tabs";
import { hasRole, PAGE_PERMISSIONS } from "@/lib/constants/roles";

type DomainTab = "TAB_A" | "TAB_B";

function DomainContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const canAccessTabB = hasRole(PAGE_PERMISSIONS.DOMAIN_TAB_B);

  const [activeTab, setActiveTab] = useState<DomainTab>(() => {
    if (tabParam === "TAB_B" && canAccessTabB) return "TAB_B";
    return "TAB_A";
  });

  const tabs = [
    { value: "TAB_A", label: "탭 A" },
    ...(canAccessTabB ? [{ value: "TAB_B", label: "탭 B" }] : []),
  ];

  const handleTabChange = (value: string) => {
    router.push(`/{domain}?tab=${value}`);
    setActiveTab(value as DomainTab);
  };

  // 탭별 데이터 페칭 ...

  return (
    <div className="flex flex-col gap-4 p-4 bg-white">
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      {activeTab === "TAB_A" && <TabAContent />}
      {activeTab === "TAB_B" && <TabBContent />}
    </div>
  );
}

export default function DomainPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <DomainContent />
    </Suspense>
  );
}
```

---

## Zustand Store 패턴

새 스토어가 필요한 경우 (매우 드묾):

```tsx
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FeatureState {
  data: SomeType | null;
  setData: (data: SomeType) => void;
  clear: () => void;
}

export const useFeatureStore = create<FeatureState>()(
  persist(
    (set) => ({
      data: null,
      setData: (data) => set({ data }),
      clear: () => set({ data: null }),
    }),
    { name: "feature-storage" }  // localStorage 키
  )
);
```

**규칙:**
- 파일명: `store/use{Feature}Store.ts`
- persist가 필요 없으면 `persist` 미들웨어 생략
- 외부에서 접근 필요 시: `useFeatureStore.getState().data`

---

## 데이터 변환 유틸리티 패턴

API 응답 ↔ 폼 데이터 변환이 복잡할 때 (`lib/utils/{domain}DataMapper.ts`):

```tsx
import { FeatureDetail, FeatureFormData, FeatureRequest } from "@/lib/types/{domain}";

/**
 * API 응답 → 폼 데이터 변환
 */
export function mapDetailToForm(data: FeatureDetail): FeatureFormData {
  return {
    name: data.name || "",
    amount: data.amount?.toString() || "",
    startDate: data.startDate || "",
  };
}

/**
 * 폼 데이터 → API 요청 변환
 */
export function mapFormToRequest(formData: FeatureFormData): FeatureRequest {
  return {
    name: formData.name,
    amount: Number(formData.amount),
    startDate: formData.startDate,
  };
}

/**
 * 숫자 포맷팅 (한국식)
 */
export function formatNumberWithComma(value: number | string): string {
  return Number(value).toLocaleString("ko-KR");
}

/**
 * 콤마 제거 → 숫자 변환
 */
export function parseNumberFromComma(value: string): number {
  return Number(value.replace(/,/g, ""));
}
```
