# 우리들만의 시상식 🏆

Next.js, Tailwind CSS, Supabase를 사용한 실시간 가중치 투표 시스템이 있는 시상식 웹사이트입니다.

## 주요 기능

- **실시간 데이터베이스 연동**: Supabase를 통한 실시간 데이터 저장 및 동기화
- **이름 선택 로그인**: 비밀번호 없이 명단에서 이름을 선택하여 로그인
- **가중치 투표 시스템**: 사용자마다 다른 `weight` 값을 가지고 있으며, 한 번 클릭 시 해당 가중치만큼 표가 추가됩니다
- **중복 투표 방지**: 이미 투표한 사용자는 다시 투표할 수 없습니다
- **관리자 대시보드**: 관리자 비밀번호로 접근하여 투표 생성/수정 및 실시간 결과 확인
- **모바일 반응형 디자인**: 다크 배경 + 골드 포인트의 고급스러운 디자인

## 기술 스택

- **Next.js 14**: React 기반 프레임워크
- **TypeScript**: 타입 안정성
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크
- **Supabase**: 실시간 데이터베이스 및 백엔드 서비스

## 시작하기

### 1. Supabase 프로젝트 생성 및 설정

자세한 설정 방법은 `SUPABASE_SETUP.md` 파일을 참고하세요.

1. https://supabase.com 에서 프로젝트 생성
2. 환경 변수 설정: 프로젝트 루트에 `.env.local` 파일 생성
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. 데이터베이스 테이블 생성 (SQL Editor에서 실행)

### 2. 의존성 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
camping/
├── app/
│   ├── category/
│   │   └── [id]/
│   │       └── page.tsx      # 부문별 투표 페이지
│   ├── globals.css           # 전역 스타일
│   ├── layout.tsx            # 루트 레이아웃
│   └── page.tsx              # 메인 페이지
├── components/
│   ├── CategoryCard.tsx      # 부문 카드 컴포넌트
│   └── VotingSection.tsx     # 투표 섹션 컴포넌트
├── lib/
│   ├── mockData.ts           # Mock 데이터
│   └── voteUtils.ts          # 투표 관련 유틸리티 함수
├── types/
│   └── index.ts              # TypeScript 타입 정의
└── package.json
```

## 데이터베이스 구조

### users 테이블
- `id`: 사용자 고유 ID
- `name`: 사용자 이름
- `weight`: 투표 가중치 (투표권 수)
- `voted`: 투표 여부

### votes 테이블
- `id`: 투표 고유 ID
- `title`: 투표 제목
- `category_id`: 카테고리 ID
- `nominees`: 후보자 리스트 (JSON)

### vote_records 테이블
- `id`: 투표 기록 고유 ID
- `user_id`: 사용자 ID
- `vote_id`: 투표 ID
- `nominee_id`: 후보자 ID
- `vote_weight`: 투표 가중치

## 가중치 투표 시스템

각 사용자는 `vote_weight` 값을 가지고 있습니다:
- 사용자마다 다른 가중치를 가질 수 있습니다 (예: 1, 2, 3, 5표)
- 한 번 클릭 시 해당 사용자의 `vote_weight`만큼 표가 추가됩니다
- 한 부문당 한 번만 투표할 수 있습니다

## 관리자 기능

관리자 비밀번호는 `app/admin/login/page.tsx` 파일의 `ADMIN_PASSWORD` 변수에서 설정할 수 있습니다.

기본 비밀번호: `admin1234`

관리자 대시보드에서 할 수 있는 작업:
- 투표 생성 및 수정
- 후보자 추가/삭제
- 실시간 투표 결과 확인
- 투표 삭제

## 페이지 구조

- `/login` - 사용자 로그인 (이름 선택)
- `/` - 메인 페이지 (투표 목록)
- `/vote/[id]` - 투표 페이지
- `/admin/login` - 관리자 로그인
- `/admin/dashboard` - 관리자 대시보드

