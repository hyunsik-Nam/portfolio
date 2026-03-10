---
description: THREE 프로젝트 태스크를 분석하고 병렬로 실행하는 워크플로우
---

## 워크플로우 실행 순서

### STEP 1 — 태스크 분석
1. Jira THREE 프로젝트에서 현재 "해야 할 일" 상태인 태스크 목록을 조회한다
2. 각 태스크의 **병렬 처리 가이드**를 읽고 의존성을 파악한다
3. 선행 작업이 완료된 태스크 중 `parallel-ready` 레이블이 붙은 것을 추출한다

### STEP 2 — 선행 작업 확인
- `blocking` 레이블 태스크가 미완료면 → 먼저 순차 실행
- blocking 태스크: THREE-6(1.1), THREE-10(2.1), THREE-17(4.1)

### STEP 3 — 병렬 실행
독립적인 태스크들을 `feature-developer` 에이전트로 **동시에** 실행한다.
각 에이전트는 `isolation: "worktree"`로 독립된 작업 공간에서 실행한다.

```
예시: Phase 1 완료 후 최대 병렬 구성

Agent 1: THREE-10 [2.1] Prisma 스키마
Agent 2: THREE-13 [3.1] 3D 공간
Agent 3: THREE-14 [3.2] 모니터 모델
Agent 4: THREE-16 [3.4] 카메라 컨트롤
Agent 5: THREE-9  [1.4] 디자인 시스템 (아직 안했다면)
```

### STEP 4 — 리뷰 & 머지
1. 각 에이전트 완료 후 `code-reviewer` 에이전트를 호출한다
2. PASS → Jira 상태를 "완료"로 전환
3. FAIL → 지적사항 수정 후 재리뷰

### STEP 5 — 다음 페이즈
1. 완료된 태스크의 후속 태스크를 확인한다
2. 새로 unblock된 태스크들로 STEP 3를 반복한다

---

## 병렬 가능 매트릭스

### 동시 작업 가능 그룹 (Phase별)

| 그룹 | 태스크 | 선행 조건 |
|------|--------|-----------|
| **A** (Phase 1) | THREE-7, THREE-8, THREE-9 | THREE-6 완료 |
| **B** (Phase 2+3) | THREE-10, THREE-13, THREE-14, THREE-16 | Phase 1 완료 |
| **C** (Phase 2+3) | THREE-11, THREE-12, THREE-15 | THREE-10 또는 THREE-14 완료 |
| **D** (Phase 4) | THREE-18~THREE-22 (5개 화면) | THREE-17 완료 |
| **E** (Phase 5) | THREE-24~THREE-27 | Phase 4 완료 |

## 실행 방법

Claude Code에서:
```
/run-jira-workflow
```

또는 직접 지시:
```
THREE 프로젝트에서 parallel-ready 태스크를 조회하고,
독립적인 태스크들을 feature-developer 에이전트로 worktree 병렬 실행해줘.
완료되면 code-reviewer로 리뷰 후 Jira 상태 업데이트해줘.
```
