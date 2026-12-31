# onboarding-todo-web

SSCCOps TODO 웹입니다. Next.js 16.5.3 App Router와 TypeScript를 사용하며 Spring Boot TODO API에 연결합니다. 4회차 구현과 실습 자료는 `week4-final` 태그에서 확인할 수 있습니다.

## 로컬 실행

Node.js 22와 npm을 사용합니다.

```bash
npm ci
```

프로젝트 루트의 `.env.local`에 로컬 API 주소를 설정합니다.

```dotenv
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

로컬 API 서버를 실행한 뒤 웹을 시작합니다.

```bash
npm run dev -- --port 5500
```

브라우저에서 `http://localhost:5500`을 엽니다. 다른 포트를 쓰려면 서버의 `ALLOWED_ORIGINS`에 해당 Origin을 추가합니다.

## 구조

| 경로 | 책임 |
|---|---|
| `app/layout.tsx`, `app/globals.css` | 문서 레이아웃과 전역 스타일 |
| `app/page.tsx` | 등록 폼, 목록 갱신, 오류 표시 |
| `components/TodoItem.tsx` | 항목, 마감일, 수정·완료·삭제 |
| `lib/api.ts` | TODO API 요청과 오류 처리 |
| `lib/api.test.ts` | Vitest로 요청 방식, URL, 본문과 오류 전달 검증 |

## 검증

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions의 `test` Job은 `npm ci` 이후 위 명령을 순서대로 실행합니다.

## Vercel 배포

Vercel에서 이 저장소를 연결하고 Next.js 프로젝트로 설정합니다. 배포 환경의 `NEXT_PUBLIC_API_BASE`에 사용할 Render API 주소를 지정합니다. 빌드 시 브라우저 번들에 포함되는 공개 값이므로 변경 사항을 반영하려면 새 빌드가 필요합니다. 서버의 `ALLOWED_ORIGINS`에는 실제 Vercel 주소를 등록합니다.

`.env.local`, `node_modules`, `.next`는 로컬 파일입니다. 의존성 재현에는 저장소의 `package-lock.json`을 사용합니다.
