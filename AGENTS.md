# AGENTS.md

## 프로젝트 구조

- Next.js App Router, TypeScript, CSS로 구성된 TODO 웹이다. 배포는 Vercel을 사용한다.
- `app/`은 라우트, 공통 레이아웃과 스타일을 관리한다. `components/`에는 TODO 항목 등 화면 컴포넌트를 둔다.
- 네트워크 요청은 `lib/api.ts`로 모은다. 서버 주소는 공개 환경변수 `NEXT_PUBLIC_API_BASE`로 설정한다.

## API와 화면

- `GET /todos`는 200, `POST /todos`는 201, `PATCH /todos/{id}`는 200, `DELETE /todos/{id}`는 204 계약을 따른다.
- 기존 JSON 키와 상태 코드를 유지한다. 선택 입력은 API 계약에 따라 생략하고 오류는 화면에 표시한다.
- 화면의 문구, 스타일과 등록·수정·완료·삭제 동작은 요청된 범위에서 변경한다.
- 공개 프런트엔드 환경변수에 비밀값을 넣지 않는다.

## 검증과 Git

- Node.js 22에서 `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`를 실행한다.
- API 변경 시 `lib/api.test.ts`의 요청 방식, URL, JSON 본문과 오류 처리를 확인한다.
- 브랜치와 PR에 Issue 번호를 연결하고 PR에 `Closes #번호`와 테스트 결과를 기록한다.
- 커밋, 푸시, 병합, 배포는 사용자 승인 범위를 따른다.
