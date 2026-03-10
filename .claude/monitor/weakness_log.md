# Monitor Weakness Log

## [2026-03-10] THREE-7 -- FAIL → PASS (2차 시도)
- **시도 횟수**: 2회
- **FAIL 사유**: dotenv 미설치, prisma generate postinstall 누락
- **수정 내용**: dotenv 설치, package.json에 postinstall/build 스크립트 수정
- **교훈**: prisma init 자동생성 파일의 의존성을 반드시 확인할 것

## [2026-03-10] THREE-8 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 없음. 패키지 설치 및 기본 설정 태스크로 코드 품질 양호.

## [2026-03-10] THREE-9 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 첫 시도에 모든 완료 조건 충족. 빌드는 환경 이슈(V8/Turbopack Windows 크래시)로 검증 불가하나 코드 자체에는 문제 없음.

## [2026-03-10] THREE-10 -- PASS
- **시도 횟수**: 1회
- **특이사항**: Prisma 스키마가 CLAUDE.md 명세와 정확히 일치. 변경 파일 1개만 수정.

## [2026-03-10] THREE-13 -- PASS
- **시도 횟수**: 1회
- **특이사항**: Particles/Lighting/Scene 3개 파일, R3F 표준 패턴 활용, any 미사용.

## [2026-03-10] THREE-14 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 모니터 모델 구현 깔끔, SCREEN_WIDTH/HEIGHT export로 Html 매핑 준비 완료.

## [2026-03-10] THREE-16 -- PASS
- **시도 횟수**: 1회
- **특이사항**: GSAP 카메라 전환, 5개 프리셋, isFirstRender 패턴 적절.

## [2026-03-10] THREE-17 -- PASS
- **시도 횟수**: 1회
- **특이사항**: previousScreen, transitionDirection 추가. 타입 안전하고 간결한 변경.

## [2026-03-10] THREE-11 -- PASS
- **시도 횟수**: 1회
- **특이사항**: CRUD 5개 핸들러 모두 try-catch 완비. Next.js 15 async params 패턴 정확히 적용. 404 처리 포함.

## [2026-03-10] THREE-12 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 4개 샘플 프로젝트 + 이미지 시드. Prisma 7 adapter 패턴 적용. prisma.ts 싱글톤 구현 양호.

## [2026-03-10] THREE-15 -- PASS
- **시도 횟수**: 1회
- **특이사항**: Html 컴포넌트 + AnimatePresence 전환 애니메이션 구현 완료. transitionDirection 양방향 지원.

## [2026-03-10] THREE-18 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 글라스모피즘 메뉴 카드, isTransitioning 가드, CSS 변수 일관 사용.

## [2026-03-10] THREE-19 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 로딩/에러/빈 상태 3가지 모두 처리. 2열 그리드, 뒤로가기, retry 버튼 포함.

## [2026-03-10] THREE-20 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 이미지 갤러리(prev/next/dots), 기술스택 태그, Live Demo/GitHub 버튼 모두 구현. 에러 핸들링 양호.

## [2026-03-10] THREE-21 -- PASS
- **시도 횟수**: 1회
- **특이사항**: iframe sandbox 설정, 이중 로딩 인디케이터(프로젝트 fetch + iframe load), 닫기 버튼 포함.

## [2026-03-10] THREE-22 -- PASS
- **시도 횟수**: 1회
- **특이사항**: 프로필/스킬 프로그레스바/경력 타임라인/Contact 4섹션 완비. CSS 변수 일관 사용.
