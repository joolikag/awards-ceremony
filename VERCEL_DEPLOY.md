# Vercel 배포 가이드

## 1단계: Git 저장소 초기화 (아직 안 했다면)

터미널에서 프로젝트 폴더로 이동 후:

```bash
git init
git add .
git commit -m "Initial commit"
```

## 2단계: GitHub 저장소 생성 및 푸시

### GitHub에서:
1. https://github.com 에서 로그인
2. 우측 상단 "+" 버튼 → "New repository" 클릭
3. Repository name 입력 (예: `awards-ceremony`)
4. Public 또는 Private 선택
5. "Create repository" 클릭

### 로컬에서:
GitHub에서 제공하는 명령어를 실행하거나:

```bash
git remote add origin https://github.com/당신의사용자명/awards-ceremony.git
git branch -M main
git push -u origin main
```

## 3단계: Vercel 배포

### Vercel 계정 생성:
1. https://vercel.com 접속
2. "Sign Up" 클릭
3. GitHub 계정으로 로그인 (권장)

### 프로젝트 배포:
1. Vercel 대시보드에서 "Add New..." → "Project" 클릭
2. GitHub 저장소 선택 (방금 만든 저장소)
3. "Import" 클릭

### 프로젝트 설정:
- **Framework Preset**: Next.js (자동 감지됨)
- **Root Directory**: `./` (기본값)
- **Build Command**: `npm run build` (자동)
- **Output Directory**: `.next` (자동)

### 환경 변수 설정 (중요!):
"Environment Variables" 섹션에서 다음 추가:

```
NEXT_PUBLIC_SUPABASE_URL = your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
```

(실제 Supabase URL과 Key를 입력하세요)

### 배포:
1. "Deploy" 버튼 클릭
2. 배포 완료까지 2-3분 대기
3. 배포 완료 후 URL 확인 (예: `https://awards-ceremony.vercel.app`)

## 4단계: 배포 확인

배포된 URL로 접속하여 테스트:
- 일반 로그인: `https://your-url.vercel.app/login`
- 관리자 로그인: `https://your-url.vercel.app/admin/login`

## 5단계: 도메인 설정 (선택사항)

Vercel에서:
1. 프로젝트 → Settings → Domains
2. 원하는 도메인 입력 (예: `awards.yourdomain.com`)
3. DNS 설정 안내에 따라 설정

## 주의사항

1. **환경 변수**: `.env.local` 파일은 Git에 올라가지 않으므로, Vercel에서 반드시 환경 변수를 설정해야 합니다.

2. **Supabase RLS**: Supabase의 Row Level Security가 제대로 설정되어 있는지 확인하세요.

3. **데이터베이스**: `database_setup.sql`을 Supabase에서 실행했는지 확인하세요.

## 문제 해결

### 배포 실패 시:
- Vercel 로그 확인 (Deployments → 해당 배포 → Logs)
- 환경 변수가 제대로 설정되었는지 확인
- Supabase URL과 Key가 올바른지 확인

### 접속은 되는데 데이터가 안 보일 때:
- Supabase RLS 정책 확인
- 브라우저 콘솔에서 에러 확인
- Supabase 대시보드에서 테이블 데이터 확인


