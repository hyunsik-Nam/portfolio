# Responsive Form 상세 패턴

## 1. 페이지 폼 (등록/수정 페이지)

전용 페이지에서 CRUD 폼을 구성하는 패턴.

### 전체 구조

```tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { format } from "date-fns";
import {
  FormTable, FormRow, FormItem, FormGroup, useFormState,
} from "@/components/ui/FormLayout";
import { ResponsiveListSelect } from "@/components/ui/ResponsiveListSelect";
import { ResponsiveDatePicker } from "@/components/ui/ResponsiveDatePicker";
import { Textbox } from "@/components/ui/Textbox";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useCodeStore } from "@/store/useCodeStore";
import { useAuthStore } from "@/store/useAuthStore";
import { FeatureFormData } from "@/lib/types/{domain}";
import {
  createFeature, updateFeature, getFeatureDetail,
} from "@/lib/api/{domain}Api";

const initialValues: FeatureFormData = {
  name: "",
  category: "",
  startDate: "",
  endDate: "",
  description: "",
};

export default function FeatureFormPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string | undefined;
  const isEdit = !!id;

  const { codes } = useCodeStore();
  const user = useAuthStore((s) => s.user);

  const {
    formData, handleChange, handleDateChange,
    handleSubmit, handleCancel, setFormData,
  } = useFormState(
    initialValues,
    undefined,
    async (data, mode) => {
      const success = mode === "create"
        ? await createFeature(data)
        : await updateFeature(id!, data);
      if (success) router.push("/{domain}");
      return success;
    },
    () => router.back(),
    isEdit ? "edit" : "create",
    [
      { key: "name", label: "이름" },
      { key: "category", label: "구분" },
    ],
  );

  // 수정 모드: 기존 데이터 로드
  useEffect(() => {
    if (!id) return;
    (async () => {
      const detail = await getFeatureDetail(id);
      if (detail) setFormData(mapDetailToForm(detail));
    })();
  }, [id]);

  return (
    <div className="w-full px-6 py-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-800">
        {isEdit ? "수정" : "등록"}
      </h2>

      <FormTable>
        <FormRow>
          <FormItem label="이름" required>
            <Textbox name="name" value={formData.name} onChange={handleChange} />
          </FormItem>
          <FormItem label="구분" required>
            <ResponsiveListSelect
              label="구분"
              name="category"
              value={formData.category}
              options={codes.salesCategory || []}
              onChange={handleChange}
            />
          </FormItem>
        </FormRow>

        <FormRow>
          <FormItem label="시작일">
            <ResponsiveDatePicker
              selected={formData.startDate ? new Date(formData.startDate) : null}
              onChange={(date) => handleDateChange("startDate", date)}
            />
          </FormItem>
          <FormItem label="종료일">
            <ResponsiveDatePicker
              selected={formData.endDate ? new Date(formData.endDate) : null}
              onChange={(date) => handleDateChange("endDate", date)}
            />
          </FormItem>
        </FormRow>

        <FormRow>
          <FormItem label="설명" colspan={2}>
            <Textarea name="description" value={formData.description} onChange={handleChange} />
          </FormItem>
        </FormRow>
      </FormTable>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="secondary" onClick={handleCancel}>취소</Button>
        <Button variant="primary" onClick={handleSubmit}>
          {isEdit ? "수정" : "등록"}
        </Button>
      </div>
    </div>
  );
}
```

---

## 2. 인라인 편집 폼 (목록 행 내부)

DataTable의 행을 클릭하거나 편집 버튼을 눌러 해당 행 내부에서 직접 편집하는 패턴.

### 상태 관리

```tsx
// 어떤 행이 편집 중인지
const [editingId, setEditingId] = useState<string | null>(null);

// 편집 중인 데이터 (원본과 분리)
const [editData, setEditData] = useState<Partial<ItemType>>({});

// 편집 시작
const handleEdit = (item: ItemType) => {
  setEditingId(item.id);
  setEditData({
    division: item.division,
    vendor: item.vendor,
    scheduledDate: item.scheduledDate,
    totalAmount: item.totalAmount,
  });
};

// 저장
const handleSave = async () => {
  const success = await updateItem(editingId!, editData);
  if (success) {
    setEditingId(null);
    onRefresh?.();
  }
};

// 취소
const handleCancel = () => {
  setEditingId(null);
  setEditData({});
};
```

### 행 렌더링 (조건부 표시/편집)

```tsx
const isEditing = editingId === item.id;

<div className={cn(
  "bg-white border rounded-lg shadow-sm",
  isEditing ? "overflow-visible" : "overflow-hidden"
)}>
  {isEditing ? (
    // 편집 모드 UI
    <div className="bg-indigo-50/70 p-4 border-b border-indigo-200">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="text-[11px] text-indigo-500 font-semibold block mb-1">
            구분
          </label>
          <ResponsiveListSelect
            label="구분"
            name="division"
            value={editData.division || ""}
            options={codes.billingMethods || []}
            onChange={(e) => setEditData(prev => ({ ...prev, division: e.target.value }))}
            className="text-xs h-8 w-28 bg-white"
          />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 font-semibold block mb-1">
            거래처
          </label>
          <Textbox
            value={editData.vendor || ""}
            onChange={(e) => setEditData(prev => ({ ...prev, vendor: e.target.value }))}
            className="text-xs h-8 w-32 bg-white"
            placeholder="거래처명"
          />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 font-semibold block mb-1">
            청구예정일
          </label>
          <ResponsiveDatePicker
            selected={editData.scheduledDate ? new Date(editData.scheduledDate) : null}
            onChange={(date) => setEditData(prev => ({
              ...prev,
              scheduledDate: date
                ? date instanceof Date ? date.toISOString().split("T")[0] : String(date)
                : "",
            }))}
            className="bg-white"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3">
        <Button size="sm" variant="secondary" onClick={handleCancel}>취소</Button>
        <Button size="sm" variant="primary" onClick={handleSave}>저장</Button>
      </div>
    </div>
  ) : (
    // 표시 모드 UI
    <div className="px-4 py-3 flex items-center gap-6">
      <span className="font-bold">{item.divisionName}</span>
      <span className="text-gray-700">{item.vendor}</span>
      <span className="font-mono text-gray-800">{item.scheduledDate}</span>
      <button onClick={() => handleEdit(item)} title="수정">
        <Edit2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )}
</div>
```

---

## 3. 확장행 + 인라인 편집 (2레벨 중첩)

BillingList처럼 부모 행을 펼치면 자식 목록이 나오고, 자식도 인라인 편집하는 패턴.

### 상태 구조

```tsx
// 1레벨: 부모 행 펼침/접힘
const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

// 2레벨: 자식 편집
const [manageEditingId, setManageEditingId] = useState<string | null>(null);
const [manageEditData, setManageEditData] = useState<Partial<ManageType>>({});

// 3레벨: 손자 편집 (필요 시)
const [detailEditingId, setDetailEditingId] = useState<string | null>(null);
const [detailEditData, setDetailEditData] = useState<Partial<DetailType>>({});

// 로컬 데이터 캐시 (API 응답을 로컬에서 관리)
const [localManages, setLocalManages] = useState<Record<string, ManageType[]>>({});
```

### renderExpandedContent 패턴

DataTable의 확장 행은 `isExpanded` 파라미터를 받아서 AnimatePresence로 처리한다.

```tsx
const renderExpandedContent = (item: ParentType, isExpanded?: boolean) => {
  const children = localManages[item.id] || [];

  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          key="expanded"
          initial={{ height: 0, opacity: 0, overflow: "hidden" }}
          animate={{ height: "auto", opacity: 1, transitionEnd: { overflow: "visible" } }}
          exit={{ height: 0, opacity: 0, overflow: "hidden" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="p-4 ml-[3%] border-l-2 border-indigo-200 pl-6 my-2">
            {children.map((child) => (
              <InlineEditCard
                key={child.id}
                item={child}
                isEditing={manageEditingId === child.id}
                onEdit={() => handleEditManage(child)}
                onSave={handleSaveManage}
                onCancel={() => setManageEditingId(null)}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
```

### DataTable에 확장 행 연결

```tsx
<DataTable
  columns={columns}
  data={data}
  getRowId={(item) => item.id}
  expandedRowIds={expandedIds}
  onRowToggle={(item) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      next.has(item.id) ? next.delete(item.id) : next.add(item.id);
      return next;
    });
  }}
  renderExpandedContent={renderExpandedContent}
/>
```

---

## 4. 새 항목 추가 패턴 (임시 ID)

인라인 편집에서 새 항목을 추가할 때 임시 ID를 사용한다.

```tsx
const handleAddItem = (parentId: string) => {
  const tempId = `temp-${Date.now()}`;
  const newItem: ManageType = {
    id: tempId,
    parentId,
    division: "",
    vendor: "",
    scheduledDate: "",
    totalAmount: 0,
  };

  // 로컬 상태에 추가
  setLocalManages(prev => ({
    ...prev,
    [parentId]: [...(prev[parentId] || []), newItem],
  }));

  // 바로 편집 모드 진입
  setManageEditingId(tempId);
  setManageEditData(newItem);
};

// 저장 시 temp ID면 create, 아니면 update
const handleSave = async () => {
  const isNew = manageEditingId?.startsWith("temp-");
  const success = isNew
    ? await createManage(manageEditData)
    : await updateManage(manageEditingId!, manageEditData);

  if (success) {
    setManageEditingId(null);
    onRefresh?.(); // 서버 데이터로 동기화
  }
};
```
