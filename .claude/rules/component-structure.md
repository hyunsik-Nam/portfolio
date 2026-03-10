# Component Structure Rules

## 페이지 컴포넌트 (app/*/page.tsx)

- Always start with `"use client";` on the first line
- Use inner function component (`XxxContent`) for logic, wrap with `Suspense` in default export:
```typescript
function PmoContent() { /* 모든 로직 */ }
export default function Pmo() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <PmoContent />
    </Suspense>
  );
}
```

## Import 순서 (반드시 이 순서 유지)

```typescript
// 1. React/Next.js
import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
// 2. UI 컴포넌트
import { Button } from "@/components/ui/Button";
// 3. 커스텀 훅
import { useCodes } from "@/lib/hooks/useCode";
import { useAuthStore } from "@/store/useAuthStore";
// 4. API 함수
import { projectList } from "@/lib/api/pmo/projectApi";
// 5. 타입
import { ProjectListItem } from "@/lib/types/projectCode";
// 6. 도메인 컴포넌트
import ProjectList from "@/components/pmo/ProjectList";
// 7. 상수/유틸
import { hasRole, ADMIN_PMO } from "@/lib/constants/roles";
// 8. 외부 라이브러리 (lucide-react, sonner, framer-motion)
```

## 상태 선언 순서

```typescript
// 1. 라우터
const router = useRouter();
const searchParams = useSearchParams();
// 2. Auth/권한
const user = useAuthStore((s) => s.user);
// 3. 공통코드
const { users, clients } = useCodes(["users", "clients"]);
// 4. 탭/페이지네이션 상태
const [activeTab, setActiveTab] = useState<string>("default");
const [totalPages, setTotalPages] = useState(1);
// 5. 데이터 상태
const [data, setData] = useState<Type[]>([]);
// 6. 필터 상태
const [filters, setFilters] = useState({ ... });
```

## 데이터 페칭 패턴

- Always use `useCallback` + `useEffect` 조합:
```typescript
const fetchData = useCallback(async () => {
  try {
    const response = await apiFunction(filters);
    setData(response.list || []);
    setTotalPages(Math.ceil((response.totalElements || 0) / PAGE_SIZE) || 1);
  } catch (err) {
    console.error("데이터 조회 실패:", err);
  }
}, [activeTab, filters]);

useEffect(() => { fetchData(); }, [fetchData]);
```

## 이벤트 핸들러 네이밍

- `handle` 접두사: 사용자 이벤트 (`handleFilterChange`, `handlePageChange`, `handleTabChange`)
- `go` 접두사: 네비게이션 (`goDetail`, `goList`)
- `on` 접두사: 검색/키 이벤트 (`onSearch`, `onKeywordKeyDown`)
- `toggle` 접두사: 토글 (`toggleExpand`)

## 피쳐 컴포넌트

- Always define Props interface before component:
```typescript
interface ProjectListProps {
  data: ProjectListItem[];
  onRefresh?: () => void;
}
export default function ProjectList({ data, onRefresh }: ProjectListProps) { }
```
- Use `default export` for components, `named export` for interfaces/types
