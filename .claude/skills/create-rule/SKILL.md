---
name: create-rule
description: >
  새 rule 파일을 .claude/rules/에 생성. 프로젝트 구조를 분석해 일관된 포맷으로 작성.
  Triggers on: "규칙 만들어줘", "rule 추가", "일관된 규칙", 
  "프로젝트 틀에 맞게", "현재 프로젝트 기준으로 규칙 생성".
allowed-tools: Read, Glob, Grep
---

## 실행 순서

### 1. 프로젝트 컨텍스트 수집 (간략히)

다음을 읽어 스택/컨벤션 파악:

- `CLAUDE.md` (있으면)
- `package.json` / `pyproject.toml` / `go.mod` 등 의존성 파일
- `.claude/rules/` 내 기존 rule 목록 (중복 방지)

### 2. 주제 확인

사용자가 주제를 명시하지 않았으면 한 줄로 질문:

> "어떤 주제의 rule을 만들까요? (예: testing, git-workflow, api-design)"

### 3. Rule 파일 작성 규칙

파일 위치: `.claude/rules/{topic}.md`

**포맷 규칙 (반드시 준수):**

- 제목: `# {topic} Rules`
- 각 규칙은 **명령형 동사**로 시작 ("Use", "Never", "Always", "Prefer")
- 모호한 표현 금지: "properly", "correctly", "as needed" 사용 안 함
- 각 규칙은 1-2줄 이내
- 규칙당 짧은 코드 예시 1개 (해당되는 경우)
- 전체 파일 50줄 이내 유지

**포맷 예시:**

```
# Testing Rules

## 필수
- Use {프로젝트 테스트 프레임워크} for all tests
- Name test files `{파일명}.test.{확장자}`
- Never skip tests with `.skip` without a TODO comment

## 금지
- Never mock the database in integration tests
```

### 4. 완료 후

생성된 파일 경로와 규칙 수를 한 줄로 출력.
CLAUDE.md에 import 추가가 필요한지 사용자에게 확인.
