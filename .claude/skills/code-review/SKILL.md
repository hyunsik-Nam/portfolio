---
name: code-review
description: |
  SOC_PMS 프로젝트 전용 코드 리뷰 스킬. 이 프로젝트에서 실제로 발생했던 버그 패턴과 함정을 기반으로 코드를 검사한다.
  사용자가 "리뷰", "검토", "review", "체크", "확인해줘", "문제 없는지", "괜찮은지", "버그 있는지" 등을 요청하면 이 스킬을 사용한다.
  코드를 수정한 직후 "확인해봐", "검토해줘"라고 하면 반드시 이 스킬을 트리거해야 한다.
  PR 리뷰, 코드 품질 체크, 잠재적 버그 탐지 등 모든 리뷰 상황에서 사용한다.
---

# SOC_PMS Code Review

이 프로젝트에서 **실제로 발생한 버그들**을 기반으로 만든 체크리스트다.
각 항목은 실제 디버깅에 수 시간이 소요되었던 사례에서 추출했다.

## 리뷰 절차

코드를 리뷰할 때 아래 체크리스트를 순서대로 확인한다.
해당 없는 항목은 건너뛰되, 해당되는 항목에서 문제가 발견되면 구체적으로 보고한다.

---

## 1. Tailwind CSS Purge 안전성

Tailwind JIT는 소스 코드에서 **정적 문자열로 존재하는 클래스만** 빌드에 포함한다.

### 체크 항목
- `tailwind.config.ts`의 `content` 배열에 해당 파일 경로가 포함되어 있는지 확인
  - 현재 포함됨: `./pages/**`, `./components/**`, `./app/**`, `./lib/**`
  - `store/`, `hooks/`에서 Tailwind 클래스를 생성하면 content에 추가 필요
- 동적 클래스 생성 여부 확인

```tsx
// 위험 — Tailwind이 감지 못함
const color = "blue";
className={`bg-${color}-500`}

// 안전 — 정적 문자열
className="bg-blue-500"
className={isActive ? "bg-blue-500" : "bg-gray-500"}
```

**실제 사례**: `lib/utils/statusUtils.ts`에서 `bg-orange-500`을 반환하는데, `lib/` 경로가 content에 빠져있어 "보류" 버튼이 화면에 보이지 않았음 (DOM에는 존재하나 스타일 미적용).

---

## 2. overflow-hidden 컨테이너 내 팝업 요소

`overflow-hidden`이 적용된 컨테이너 안에 DatePicker, Select 드롭다운, 툴팁 등 **컨테이너 밖으로 나가야 하는 요소**가 있으면 잘린다.

### 체크 항목
- `overflow-hidden` 클래스가 있는 컨테이너 내부에 아래 컴포넌트가 사용되는지 확인:
  - `ResponsiveDatePicker` / `DatePicker`
  - `ResponsiveListSelect` / `SelectBox` / `ListSelect`
  - `Modal` 내부의 폼 요소
  - 커스텀 드롭다운이나 팝오버

### 해결 패턴
```tsx
// 방법 1: 조건부 overflow (편집 모드일 때만 해제)
className={cn(
  "bg-white border rounded-lg shadow-sm",
  isEditing ? "overflow-visible" : "overflow-hidden"
)}

// 방법 2: framer-motion transitionEnd 활용 (애니메이션 컨테이너)
initial={{ height: 0, opacity: 0, overflow: "hidden" }}
animate={{ height: "auto", opacity: 1, transitionEnd: { overflow: "visible" } }}
exit={{ height: 0, opacity: 0, overflow: "hidden" }}
```

**실제 사례**: `BillingList.tsx`에서 대금청구 편집 시 DatePicker 캘린더가 manage 카드의 `overflow-hidden`에 의해 잘림.

---

## 3. AnimatePresence 패턴

framer-motion의 `AnimatePresence`는 **자신의 직접 자식**이 DOM에서 제거될 때만 exit 애니메이션을 실행한다.

### 체크 항목
- 조건부 렌더링이 `AnimatePresence` **내부**에 있는지 확인
- `initial={false}`로 초기 마운트 시 애니메이션을 방지하고 있는지 확인

```tsx
// 잘못된 패턴 — exit 애니메이션 작동 안 함
{isExpanded && (
  <AnimatePresence>
    <motion.div exit={{ height: 0 }}>...</motion.div>
  </AnimatePresence>
)}

// 올바른 패턴
<AnimatePresence initial={false}>
  {isExpanded && (
    <motion.div key="expanded"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
    >
      ...
    </motion.div>
  )}
</AnimatePresence>
```

**실제 사례**: `StatusUserList.tsx`, `StatusProjectList.tsx`에서 토글 접힘 애니메이션이 작동하지 않음. `DataTable`이 조건부로 확장 행을 마운트/언마운트해서 AnimatePresence가 exit를 감지하지 못했음.

---

## 4. Zustand Persist 스토어

### 체크 항목
- 새 persist 스토어 추가 시:
  - `version` 필드가 설정되어 있는지
  - `migrate` 함수가 구현되어 있는지
  - `onRehydrateStorage`로 hydration 완료를 추적하고 있는지
  - `partialize`로 런타임 전용 상태(`isLoading`, `error` 등)를 제외하고 있는지
- 기존 스토어 스키마 변경 시:
  - `version` 값을 올렸는지
- hydration에 의존하는 코드가 `_hasHydrated` 체크를 하고 있는지

**실제 사례**: `useCodeStore`에 version/migrate가 없어서 서버 재배포 시 이전 스키마의 localStorage 데이터가 그대로 사용됨. code.name 대신 코드값이 표시되거나 데이터가 불완전하게 로드됨.

---

## 5. XSS 방지

### 체크 항목
- `dangerouslySetInnerHTML` 사용 시 반드시 sanitize 처리 확인
- 사용자 입력이 HTML로 렌더링되는 경로 추적

```tsx
// 위험
<div dangerouslySetInnerHTML={{ __html: data.content }} />

// 안전
import DOMPurify from "dompurify";
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data.content ?? "") }} />
```

**현재 상태**: `app/board/[boardId]/page.tsx`에서 sanitize 없이 `dangerouslySetInnerHTML` 사용 중.

---

## 6. 타입 안전성

### 체크 항목
- `catch (e: any)` 대신 `catch (e: unknown)` + 타입 가드 사용
- `as any` 타입 단언 최소화
- API 응답 타입이 명시적으로 정의되어 있는지

```tsx
// 위험
catch (e: any) {
  setError(e?.message ?? "오류 발생");
}

// 안전
catch (e: unknown) {
  const message = e instanceof Error ? e.message : "오류 발생";
  setError(message);
}
```

---

## 7. 디버그 코드 잔존

### 체크 항목
- `console.log` 문이 남아있지 않은지 확인
- `console.error`와 `console.warn`은 에러 처리 목적이면 허용
- 주석 처리된 코드 블록이 불필요하게 남아있지 않은지

---

## 8. 반응형 처리

### 체크 항목
- 데스크톱/모바일 분기가 일관되게 처리되고 있는지
  - 데스크톱: `hidden lg:block` 또는 `lg:flex`
  - 모바일: `lg:hidden`
- 폼 입력에 `Responsive*` 컴포넌트를 사용하고 있는지
  - `ResponsiveListSelect` (select 대신)
  - `ResponsiveDatePicker` (DatePicker 대신)
- 테이블은 `DataTable` + `MobileCardList`(또는 `ProjectCard`) 조합인지

---

## 리뷰 결과 보고 형식

리뷰 완료 시 아래 형식으로 보고한다:

```
## 리뷰 결과

### 발견된 문제
- [심각도] 파일:라인 — 설명

### 권장 개선사항
- 파일:라인 — 설명

### 확인 완료 (문제 없음)
- 체크 항목 목록
```

심각도 기준:
- `치명`: 런타임 에러 또는 보안 취약점
- `높음`: 기능 오작동 (사용자에게 보이는 버그)
- `중간`: 코드 품질 문제 (동작은 하지만 개선 필요)
- `낮음`: 스타일/컨벤션 위반
