# State & Hooks Rules

## Zustand 스토어 (store/)

- Use `create<InterfaceType>((set) => ({...}))` 패턴
- Always define state interface before store creation
- Never use persist middleware unless explicitly required
- Access pattern in components:
```typescript
// 선택적 구독 (리렌더 최적화)
const user = useAuthStore((s) => s.user);
// 액션만 필요할 때
const { setLogin, setLogout } = useAuthStore();
```

## 공통코드 훅 사용

- Use `useCode` for single code, `useCodes` for multiple:
```typescript
const { data: users = [] } = useCode("users");
const { users, clients, salesStep } = useCodes(["users", "clients", "salesStep"]);
```
- Never fetch code data with raw apiClient — Always use these hooks
- Query key is always `["codes", keyName]`

## React Query 규칙

- Default `staleTime`: 5분 (`queryClient.ts`에 설정됨)
- Default `refetchOnWindowFocus`: false (코드 쿼리만 true)
- Never create new `QueryClient` — Use `@/lib/queryClient` singleton

## 폼 상태 관리

- Use `useFormState` hook from `@/components/ui/FormLayout`:
```typescript
const { formData, handleChange, handleDateChange, setFieldValue, handleSubmit } =
  useFormState(initialValues, initialData, onSubmit, onCancel, mode, validationRules);
```
- Never use react-hook-form or formik — This project uses custom form state
- Number fields: store as comma-formatted string in formData, convert with `parseNumberFromComma()` in mapper
- Date fields: store as `Date | null` in formData, convert with `formatDate()` in mapper

## 인라인 편집 상태 패턴

- Use `editingId` + `editData` pair:
```typescript
const [editingId, setEditingId] = useState<string | null>(null);
const [editData, setEditData] = useState<Partial<ItemType>>({});
```

## 비동기 핸들러 패턴

- Always use try-catch
- Use `toast.error("메시지")` from sonner on failure
- Call `onRefresh?.()` after successful mutation
- Use `window.confirm()` before destructive actions:
```typescript
const handleDelete = async (id: string) => {
  if (!window.confirm("정말 삭제하시겠습니까?")) return;
  const success = await deleteXxx(id);
  if (!success) { toast.error("삭제에 실패했습니다."); return; }
  onRefresh?.();
};
```
