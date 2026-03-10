# SOC_PMS UI 컴포넌트 API 레퍼런스

이 문서는 프로젝트에서 사용 가능한 주요 UI 컴포넌트의 Props를 정리한다.

## 목차

1. [DataTable](#datatable)
2. [MobileCardList](#mobilecardlist)
3. [Tabs](#tabs)
4. [SelectBox](#selectbox)
5. [FilterGroup](#filtergroup)
6. [기타 컴포넌트 요약](#기타-컴포넌트-요약)

---

## DataTable

**Import:** `import { DataTable, Column } from "@/components/ui/DataTable";`

### Column<T>

```tsx
interface Column<T> {
  header: string;              // 컬럼 헤더 텍스트
  accessorKey: keyof T;        // 데이터 필드 키
  align?: "left" | "center" | "right";  // 텍스트 정렬 (기본: center)
  width?: string;              // CSS width (예: "10%", "120px")
  render?: (value: any, item: T) => React.ReactNode;  // 커스텀 렌더러
  cardColSpan?: number;        // MobileCardList에서의 grid span
  hidden?: boolean;            // 숨김 여부
  noTruncate?: boolean;        // truncate 비활성화
}
```

### DataTableProps<T>

```tsx
interface DataTableProps<T> {
  columns: Column<T>[];        // 컬럼 배열
  data: T[];                   // 데이터 배열
  className?: string;          // 컨테이너 클래스
  onRowClick?: (item: T) => void;  // 행 클릭 핸들러

  // 확장행 지원 (선택적)
  getRowId?: (item: T) => string;
  expandedRowIds?: Set<string>;
  onRowToggle?: (item: T) => void;
  renderExpandedContent?: (item: T) => React.ReactNode;

  // 스타일 커스터마이징
  variant?: "default" | "compact";   // compact: 확장행 내부 테이블용
  headerClassName?: string;
  cellClassName?: string;
  emptyMessage?: string;       // 빈 데이터 메시지 (기본: "데이터가 없습니다.")
}
```

### 사용 예시

```tsx
const columns: Column<ContractListItem>[] = [
  { header: "No", accessorKey: "rowNum", align: "center", width: "4%" },
  { header: "사업명", accessorKey: "projectName", align: "left", width: "18%", cardColSpan: 2 },
  {
    header: "예산금액",
    accessorKey: "budgetAmount",
    align: "right",
    width: "10%",
    render: (value: number) => `${value.toLocaleString()}원`,
  },
  {
    header: "계약기간",
    accessorKey: "contractStartDate",
    align: "center",
    width: "14%",
    cardColSpan: 2,
    render: (_: string, item: ContractListItem) =>
      `${item.contractStartDate} ~ ${item.contractEndDate}`,
  },
];

<DataTable
  columns={columns}
  data={data}
  getRowId={(item) => item.prtId}
  onRowClick={(item) => router.push(`/detail/${item.id}`)}
/>
```

---

## MobileCardList

**Import:** `import { MobileCardList } from "@/components/ui/MobileCardList";`

자동으로 `lg:hidden`이 적용된다 (alwaysVisible 제외).

### Props

```tsx
interface MobileCardListProps<T> {
  data: T[];
  getItemId: (item: T) => string;

  // 카드 헤더
  renderHeader: (item: T, isExpanded: boolean) => React.ReactNode;

  // 정보 그리드
  getFields: (item: T) => MobileCardField[];
  gridCols?: 2 | 3;           // 기본: 2

  // 확장 (옵션)
  expandedIds?: Set<string>;
  loadingIds?: Set<string>;
  onToggle?: (id: string) => void;
  renderExpanded?: (item: T) => React.ReactNode;

  // 기타
  onCardClick?: (item: T) => void;
  renderActions?: (item: T) => React.ReactNode;
  emptyMessage?: string;
  renderSummary?: () => React.ReactNode;
  isHighlighted?: (item: T) => boolean;
  alwaysVisible?: boolean;     // true이면 lg:hidden 없이 항상 표시
  summaryPosition?: "top" | "bottom";
}

interface MobileCardField {
  label: string;
  value: React.ReactNode;
  colSpan?: number;           // grid span (기본 1)
}
```

### 사용 예시

```tsx
<MobileCardList
  data={data}
  getItemId={(item) => item.prtId}
  onCardClick={(item) => router.push(`/detail/${item.id}`)}
  emptyMessage="검색 결과가 없습니다."
  renderHeader={(item) => (
    <div className="flex items-center justify-between">
      <div className="min-w-0">
        <p className="text-sm font-bold text-gray-900 truncate">{item.projectName}</p>
        <p className="text-xs text-gray-500">{item.clientName}</p>
      </div>
      <span className={cn(
        "shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold",
        item.status === "진행중" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"
      )}>
        {item.status}
      </span>
    </div>
  )}
  getFields={(item) => [
    { label: "예산금액", value: `${item.budgetAmount.toLocaleString()}원` },
    { label: "계약기간", value: `${item.startDate} ~ ${item.endDate}`, colSpan: 2 },
  ]}
/>
```

---

## Tabs

**Import:** `import { Tabs } from "@/components/ui/Tabs";`

```tsx
interface TabItem {
  value: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
  className?: string;
  tabClassName?: string;
  rightContent?: React.ReactNode;  // 탭 우측에 버튼 등 추가 가능
}
```

### 사용 예시

```tsx
const tabs = [
  { value: "LIST", label: "목록" },
  { value: "CHART", label: "차트" },
];

<Tabs
  tabs={tabs}
  activeTab={activeTab}
  onTabChange={(value) => {
    router.push(`/{domain}?tab=${value}`);
    setActiveTab(value as TabType);
  }}
/>
```

---

## SelectBox

**Import:**
```tsx
import SelectBox from "@/components/ui/SelectBox";
import { toSelectOptions } from "@/components/ui/SelectBox";
```

```tsx
interface SelectBoxProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: CodeItem[];          // { label: string; value: string }[]
  error?: string;
  placeholder?: string;
}
```

### toSelectOptions 유틸리티

데이터 배열을 SelectBox 옵션 형식으로 변환:

```tsx
const memberOptions = toSelectOptions(memberList, "name", "id");
// [{ label: "홍길동", value: "1" }, { label: "김철수", value: "2" }]
```

---

## FilterGroup

**Import:** `import { FilterGroup } from "@/components/pmo/FilterGroup";`

Desktop과 Mobile 양쪽 변형을 지원하는 필터 컴포넌트:

```tsx
// Desktop
<div className="hidden lg:flex bg-white p-4 flex-col gap-4">
  <div className="flex flex-row gap-4 items-end">
    <FilterGroup
      variant="desktop"
      filters={filterConfigs}
      values={filters[activeTab]}
      onChange={handleFilterChange}
    />
  </div>
</div>

// Mobile
<div className="flex lg:hidden w-full overflow-x-auto pb-2 scrollbar-hide px-2">
  <div className="flex flex-row gap-4 items-end flex-nowrap">
    <FilterGroup
      variant="mobile"
      filters={filterConfigs}
      values={filters[activeTab]}
      onChange={handleFilterChange}
    />
  </div>
</div>
```

`filterConfigs` 형태:

```tsx
const filterConfigs = [
  { label: "상태", name: "status", options: codes.statuses || [] },
  { label: "구분", name: "categoryType", options: codes.categoryTypes || [] },
];
```

---

## 기타 컴포넌트 요약

### Button
```tsx
import { Button } from "@/components/ui/Button";
// variant: "default" | "outline" | "ghost" | "destructive"
<Button variant="outline" onClick={handleClick}>취소</Button>
```

### Textbox
```tsx
import { Textbox } from "@/components/ui/Textbox";
<Textbox label="이름" name="name" value={value} onChange={handleChange} required />
```

### Modal
```tsx
import { Modal } from "@/components/ui/Modal";
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="제목">
  {/* 모달 내용 */}
</Modal>
```

### Pagination
```tsx
import Pagination from "@/components/ui/Pagination";
<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={(p) => setPage(p)}
/>
```

### Badge
```tsx
import { Badge } from "@/components/ui/Badge";
<Badge variant="success">완료</Badge>
```

### DatePicker
```tsx
import { DatePicker } from "@/components/ui/DatePicker";
<DatePicker label="시작일" name="startDate" value={value} onChange={handleChange} />
```

### FormLayout
```tsx
import { FormLayout } from "@/components/ui/FormLayout";
<FormLayout title="기본 정보" cols={2}>
  {/* 폼 필드들 */}
</FormLayout>
```

### FileManager
```tsx
import FileManager from "@/components/common/FileManager";
<FileManager entityType="project" entityId={id} />
```
