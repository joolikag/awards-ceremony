# Supabase 연결 및 설정 가이드

## 1. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 입력하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Supabase 프로젝트 정보 가져오기

1. https://supabase.com 에서 프로젝트 선택
2. Settings > API 메뉴로 이동
3. 다음 정보를 복사:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`에 입력
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`에 입력

## 2. 데이터베이스 테이블 생성

Supabase 대시보드에서 **SQL Editor**로 이동하여 `database_setup.sql` 파일의 내용을 실행하세요.

또는 다음 단계로 진행:

1. Supabase 대시보드 > SQL Editor
2. `database_setup.sql` 파일 내용을 복사하여 붙여넣기
3. "Run" 버튼 클릭

이 SQL은 다음을 생성합니다:
- `users` 테이블 (19명의 초기 사용자 데이터 포함)
- `polls` 테이블 (투표 주제 및 후보자)
- `vote_records` 테이블 (투표 기록)
- Row Level Security (RLS) 정책 설정

## 3. 19명의 사용자 명단

다음 사용자들이 자동으로 생성됩니다:

1. 김철수 (weight: 1)
2. 이영희 (weight: 2)
3. 박민수 (weight: 3)
4. 정수진 (weight: 1)
5. 최동현 (weight: 5)
6. 강미영 (weight: 1)
7. 윤태호 (weight: 2)
8. 임지은 (weight: 1)
9. 한소희 (weight: 3)
10. 오준혁 (weight: 1)
11. 신유진 (weight: 2)
12. 조성민 (weight: 1)
13. 배수진 (weight: 4)
14. 홍길동 (weight: 1)
15. 김민지 (weight: 2)
16. 이준호 (weight: 1)
17. 박서연 (weight: 3)
18. 최우진 (weight: 1)
19. 강하늘 (weight: 2)

## 4. 관리자 비밀번호 설정

`app/admin/login/page.tsx` 파일에서 관리자 비밀번호를 변경할 수 있습니다:

```typescript
const ADMIN_PASSWORD = 'admin1234'; // 여기를 원하는 비밀번호로 변경
```

## 5. 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

## 주요 기능

### 일반 사용자
- `/login` - 이름 선택하여 로그인
- `/` - 투표 목록 확인
- `/vote/[id]` - 투표하기 (한 번만 가능)
- 투표 시 `users.voted`가 `true`로 변경됨
- 사용자의 `weight` 값만큼 득표수에 추가됨

### 관리자
- `/admin/login` - 관리자 비밀번호로 로그인
- `/admin/dashboard` - 투표 생성/수정/삭제 및 실시간 결과 확인

## 디자인

- 다크 배경 (#0F0F0F)
- 골드 포인트 (#D4AF37)
- 모바일 반응형 디자인


