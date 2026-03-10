---
name: responsive-form
description: |
  SOC_PMS 프로젝트의 반응형 폼 생성 스킬. 데스크톱/모바일 양쪽에서 일관되게 동작하는 폼을 프로젝트 컨벤션에 맞게 생성한다.
  이 스킬은 사용자가 폼 페이지, 등록 페이지, 수정 페이지, 인라인 편집 UI를 만들 때 사용한다.
  "폼 만들어줘", "등록 페이지", "수정 페이지", "입력 폼", "편집 기능", "인라인 편집",
  "form", "create page", "edit page", "write page", "입력 화면", "등록 화면",
  "FormTable", "FormRow", "인라인 수정", "행 편집" 등의 키워드에 트리거된다.
  새로운 폼이나 편집 UI를 만들 때 반드시 이 스킬을 참조해야 한다.
---

# SOC_PMS Responsive Form Generator

이 프로젝트의 폼은 데스크톱과 모바일에서 다른 UI를 제공한다.
반드시 `Responsive*` 계열 컴포넌트와 `FormLayout` 시스템을 사용해야 한다.

## 폼 유형

이 프로젝트에서 폼은 두 가지 유형으로 나뉜다:

| 유형 | 사용 상황 | 대표 예시 |
|------|----------|----------|
| **페이지 폼** | 등록/수정 전용 페이지 | `app/sales/consulting/new/page.tsx` |
| **인라인 폼** | 목록 행 내부에서 편집 | `components/contractManage/BillingList.tsx` |

각 유형별 상세 패턴은 `references/patterns.md`를 참조한다.

---

## 필수 컴포넌트 (절대 직접 구현하지 않는다)

### 레이아웃 컴포넌트
```tsx
import {
  FormTable,     // 폼 전체 컨테이너
  FormRow,       // 가로 행 (PC: flex-row, Mobile: flex-col)
  FormItem,      // 개별 필드 (label + input)
  FormGroup,     // 접을 수 있는 섹션 (모바일에서 카드형)
  FormSection,   // 섹션 헤더
  useFormState,  // 폼 상태 관리 훅
} from "@/components/ui/FormLayout";
```

### 입력 컴포넌트
```tsx
// 반드시 Responsive* 계열을 사용한다 (모바일 대응 내장)
import { ResponsiveListSelect } from "@/components/ui/ResponsiveListSelect";
import { ResponsiveDatePicker } from "@/components/ui/ResponsiveDatePicker";

// 기본 입력
import { Textbox } from "@/components/ui/Textbox";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
```

### 컴포넌트 선택 규칙

| 입력 종류 | 사용할 컴포넌트 | 직접 사용 금지 |
|----------|---------------|--------------|
| 셀렉트/드롭다운 | `ResponsiveListSelect` | `<select>`, `SelectBox` 단독 사용 |
| 날짜 선택 | `ResponsiveDatePicker` | `DatePicker` 단독 사용 |
| 텍스트 입력 | `Textbox` | `<input>` 직접 사용 |
| 텍스트 영역 | `Textarea` | `<textarea>` 직접 사용 |
| 버튼 | `Button` | `<button>` 직접 사용 |

이유: `Responsive*` 컴포넌트는 내부에서 데스크톱/모바일을 자동 분기한다.
- 데스크톱: `SelectBox`, `DatePicker` (표준 UI)
- 모바일: `ListSelect`(바텀시트), `MobileDatePicker`(휠 피커)

---

## FormItem 사용법

```tsx
<FormRow>
  {/* 1칸 차지 (PC에서 50% 너비) */}
  <FormItem label="상담구분" required>
    <ResponsiveListSelect ... />
  </FormItem>

  {/* 1칸 차지 */}
  <FormItem label="상담방법" required>
    <ResponsiveListSelect ... />
  </FormItem>
</FormRow>

<FormRow>
  {/* 2칸 차지 (PC에서 100% 너비) */}
  <FormItem label="사업명" required colspan={2}>
    <Textbox ... />
  </FormItem>
</FormRow>
```

- `colspan={1}` (기본값): PC에서 행의 절반
- `colspan={2}`: PC에서 행 전체 차지
- 모바일에서는 항상 전체 너비

---

## 날짜 처리 규칙

상태에는 항상 `"yyyy-MM-dd"` **문자열**로 저장한다.

```tsx
// 상태 → DatePicker (string → Date)
<ResponsiveDatePicker
  selected={formData.startDate ? new Date(formData.startDate) : null}
  onChange={(date) =>
    setFormData(prev => ({
      ...prev,
      startDate: date ? format(date, "yyyy-MM-dd") : "",
    }))
  }
/>

// useFormState 사용 시
<ResponsiveDatePicker
  selected={formData.startDate ? new Date(formData.startDate) : null}
  onChange={(date) => handleDateChange("startDate", date)}
/>
```

---

## 셀렉트 옵션 데이터

드롭다운 옵션은 항상 `useCodeStore`에서 가져온다.

```tsx
const { codes } = useCodeStore();

<ResponsiveListSelect
  label="사업구분"
  name="category"
  value={formData.category}
  options={codes.salesCategory || []}
  onChange={handleChange}
/>
```

옵션이 코드 스토어에 없는 경우 `toSelectOptions` 유틸리티를 사용한다:

```tsx
import { toSelectOptions } from "@/components/ui/SelectBox";

const memberOptions = toSelectOptions(members, "username", "id");
```

---

## useFormState 훅

페이지 폼에서는 `useFormState`를 사용하면 상태 관리 보일러플레이트를 줄일 수 있다.

```tsx
const {
  formData,
  formMode,        // "create" | "edit"
  handleChange,    // input onChange 핸들러
  handleDateChange,// 날짜 전용 핸들러
  handleNumberChange, // 숫자(콤마) 전용 핸들러
  handleSubmit,    // 제출 (validation 포함)
  handleCancel,    // 취소
  handleDelete,    // 삭제
  setFieldValue,   // 개별 필드 직접 설정
  setFormData,     // 전체 폼 데이터 설정
} = useFormState(
  initialValues,     // 초기값
  existingData,      // 수정 모드 시 기존 데이터
  onSubmit,          // async (data, mode) => boolean
  onCancel,          // () => void
  "create",          // mode
  [                  // 필수값 검증 규칙
    { key: "name", label: "이름" },
    { key: "category", label: "구분" },
  ],
  onDelete,          // async (id) => boolean (선택)
  "id",              // ID 필드명 (선택)
  customValidate,    // 커스텀 검증 함수 (선택)
);
```

---

## overflow-hidden 주의사항

폼이 `overflow-hidden` 컨테이너 안에 있으면 DatePicker 캘린더가 잘린다.

```tsx
// 인라인 편집 폼의 부모 카드
<div className={cn(
  "bg-white border rounded-lg shadow-sm",
  isEditing ? "overflow-visible" : "overflow-hidden"
)}>
  {isEditing ? <EditForm /> : <DisplayView />}
</div>
```

애니메이션 컨테이너 (framer-motion)에서는 `transitionEnd`를 사용한다:

```tsx
<motion.div
  initial={{ height: 0, opacity: 0, overflow: "hidden" }}
  animate={{ height: "auto", opacity: 1, transitionEnd: { overflow: "visible" } }}
  exit={{ height: 0, opacity: 0, overflow: "hidden" }}
>
```

---

## 버튼 배치

```tsx
// 페이지 폼: 우측 하단 정렬
<div className="flex justify-end gap-3 pt-4">
  <Button variant="secondary" onClick={handleCancel}>취소</Button>
  <Button variant="primary" onClick={handleSubmit}>
    {formMode === "create" ? "등록" : "수정"}
  </Button>
</div>

// 인라인 폼: 행 내부 컴팩트
<div className="flex items-center gap-2">
  <Button size="sm" variant="secondary" onClick={handleCancel}>취소</Button>
  <Button size="sm" variant="primary" onClick={handleSave}>저장</Button>
</div>
```

---

## 상세 패턴

복잡한 폼 패턴(페이지 폼 전체 구조, 인라인 편집 상태 관리, 중첩 편집)은
`references/patterns.md`를 참조한다.
