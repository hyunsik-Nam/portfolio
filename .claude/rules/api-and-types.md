# API & Type Rules

## API 함수 작성 (lib/api/)

- Always import and use `apiClient` from `@/lib/api-client` — Never use axios directly
- Use `async function` or `const fn = async () =>` 스타일 (프로젝트 내 혼용 허용)
- Always wrap in try-catch, return fallback on error

### 조회 함수 패턴
```typescript
export const getXxxList = async (params: XxxFilter): Promise<XxxPageResponse> => {
  try {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "")
        queryParams.append(key, value.toString());
    });
    const response = await apiClient.get<SpringPage<XxxResponse>>(
      `/api/xxx?${queryParams.toString()}`
    );
    return toPageResponse(response);
  } catch (error) {
    console.error("조회 실패:", error);
    return { list: [], totalElements: 0, totalPages: 0, page: 0, size: 10 };
  }
};
```

### CUD 함수 패턴 (boolean 반환)
```typescript
export async function createXxx(data: XxxRequest): Promise<boolean> {
  try {
    await apiClient.post("/api/xxx", data);
    return true;
  } catch (error) {
    console.error("생성 실패:", error);
    return false;
  }
}
```
- `create*` → `apiClient.post`, return `boolean`
- `update*` → `apiClient.put` or `apiClient.patch`, return `boolean`
- `delete*` → `apiClient.delete`, return `boolean`

### 성공 토스트
- Use `messageUse: true` in apiClient options for user-facing mutations:
```typescript
await apiClient.post("/api/xxx", data, {}, true);
```

## 타입 정의 (lib/types/)

### 네이밍 규칙 (접미사 필수)
| 접미사 | 용도 | 예시 |
|--------|------|------|
| `Response` | API GET 응답 DTO | `ProjectDetailResponse` |
| `Request` | API POST/PUT body | `ProjectRequest` |
| `Filter` | 쿼리 파라미터 | `ProjectFilter` |
| `FormData` | 프론트 폼 상태 | `ProjectFormData` |
| `ListItem` | 리스트 표시용 | `ProjectListItem` |

### 타입 3분리 패턴
- **Response**: 백엔드 필드명과 동일, string 날짜, number 금액
- **FormData**: `Date | null` 날짜, 콤마 포맷 string 금액, UI 전용 필드(groupId 등)
- **Request**: API 전송용, `formatDate()` 변환된 string 날짜, `parseNumberFromComma()` 변환된 number 금액

### 변환 함수 (lib/utils/)
- `mapDetailToForm(response)` — Response → FormData
- `mapFormToRequest(formData)` — FormData → Request
- Never convert types inline in components — Always use mapper functions

## 캐시 무효화

- 새 API 도메인 추가 시 `lib/api-client.ts`의 `PATTERN_TO_QUERY_KEYS`에 등록:
```typescript
"/api/new-domain": ["relatedCodeKey1", "relatedCodeKey2"]
```

## 공통코드 추가

- 새 드롭다운 코드 추가 시 `lib/api/code.ts`의 `CODE_ENDPOINTS`에 등록
- `lib/types/code.ts`의 `CodeData` 인터페이스에 키 추가
