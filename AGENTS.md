# AGENTS.md

## 프로젝트
- HTML, CSS, JavaScript로 구성된 TODO 프론트엔드다.
- sscc-todo-server의 API를 사용하며 Cloudflare Pages에 배포한다.

## 구조
- index.html: 화면 구조와 스타일
- js/config.js: API_BASE 서버 주소
- js/api.js: fetch를 이용한 API 요청
- js/app.js: 화면 렌더링과 이벤트 처리
- fetch는 api.js에서만 사용한다.
- 서버 주소는 config.js에서만 관리한다.
- 기존 함수명과 import/export 구조를 유지한다.

## API 계약
- GET /todos: 200
- POST /todos: 201
- PATCH /todos/{id}: 200
- DELETE /todos/{id}: 204
- 요청 JSON 키는 서버 API 계약에 맞춘다.
- 선택 필드가 없으면 계약에 따라 생략한다.
- API 오류는 사용자에게 표시한다.

## Git과 PR
- Issue → Branch → Commit → PR 순서를 지킨다.
- Branch와 Commit 메시지에 Issue 번호를 포함한다.
- PR에 Closes #번호와 테스트 결과를 기록한다.
- CI 통과와 검토 후 Squash Merge한다.

## 테스트와 배포
- node --test를 실행한다.
- API 변경 시 tests/api.test.js에서 Method, URL, JSON 본문을 검사한다.
- 로컬 확인은 python -m http.server 5500으로 실행한다.
- 서버 API가 먼저 배포된 뒤 관련 웹 기능을 배포한다.

## 하지 말 것
- API 주소를 여러 파일에 하드코딩하지 않는다.
- 비밀값을 프론트엔드에 저장하지 않는다.
- 범위 밖의 수정이나 기존 테스트 삭제를 하지 않는다.
- 허락 없이 Commit, Push, Merge하지 않는다.

## 완료 전 확인
- API 계약과 파일별 책임을 유지했는가?
- node --test가 통과하는가?
- 화면의 등록, 수정, 완료, 삭제가 정상 동작하는가?
