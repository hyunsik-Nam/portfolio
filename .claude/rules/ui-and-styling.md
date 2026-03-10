# UI & Styling Rules

## 반응형 레이아웃

- Always provide desktop AND mobile views
- Desktop filter: `className="hidden lg:flex ..."`
- Mobile filter: `className="flex lg:hidden ..."`
- Desktop table: `className="hidden lg:block"` with `<DataTable />`
- Mobile cards: `className="grid grid-cols-1 gap-4 lg:hidden"`

## 페이지 최상위 래퍼

```typescript
<div className="flex flex-col gap-4 p-4 transition-all duration-300 bg-white">
```

## 클래스 병합

- Always use `cn()` from `@/lib/utils` for conditional classes:
```typescript
className={cn("base-classes", isActive && "active-class", className)}
```
- Never concatenate strings for Tailwind classes

## 폼 UI 컴포넌트 계층

- Always use FormLayout components, never build custom form grids:
```
FormTable > FormGroup(title) > FormRow > FormItem(label, colspan)
```
- Use `FormSubGroup` + `FormSubItem` for nested fields (원가, 소계 등)
- Use `FormGrid` + `FormGridItem` for multi-column grid layout
- `colspan={2}` for full-width items in FormItem

## DataTable 컬럼 정의

```typescript
const columns: Column<ItemType>[] = [
  { header: "이름", accessorKey: "name", width: "200px" },
  { header: "상태", accessorKey: "status", align: "center",
    render: (value) => <Badge>{value}</Badge> },
  { header: "금액", accessorKey: "amount", align: "right",
    render: (value) => formatNumberWithComma(value) },
];
```

## 색상 사용

- Use `brand-primary` / `brand-secondary` for brand elements
- Use `active` / `pending` / `closed` / `risk` for status badges
- Never use raw hex colors — Always use Tailwind theme tokens

## 아이콘

- Use `lucide-react` only — Never import from other icon libraries
- Import individual icons: `import { Plus, Trash2, Edit } from "lucide-react"`

## 토스트 알림

- Use `toast` from `sonner`:
```typescript
import { toast } from "sonner";
toast.error("에러 메시지");
toast.success("성공 메시지"); // 또는 apiClient의 messageUse 사용
```

## 페이지네이션

- Use `<Pagination_v2 />` component
- Wrapper class: `className="mt-4 flex justify-center pb-8"`
