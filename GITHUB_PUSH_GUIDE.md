# GitHub에 코드 올리기 - 완벽 가이드

## 전체 순서 요약

1. Git 저장소 초기화
2. 파일 추가 및 커밋
3. GitHub에서 저장소 생성
4. Remote 연결
5. 푸시

---

## 1단계: Git 저장소 초기화 (이미 완료)

```bash
git init
```

✅ 이미 완료했습니다.

---

## 2단계: 파일 추가 및 커밋 (이미 완료)

```bash
git add .
git commit -m "Initial commit"
```

✅ 이미 완료했습니다.

---

## 3단계: GitHub에서 저장소 생성

### 방법:
1. https://github.com 접속 → 로그인
2. 우측 상단 **"+"** 버튼 클릭 → **"New repository"** 선택
3. **Repository name** 입력: `awards-ceremony` (또는 원하는 이름)
4. **Public** 또는 **Private** 선택
5. ⚠️ **"Initialize this repository with a README" 체크 해제** (이미 커밋했으므로)
6. **"Add .gitignore"** 체크 해제 (이미 있음)
7. **"Choose a license"** 선택 안 해도 됨
8. **"Create repository"** 클릭

---

## 4단계: Remote 연결

### GitHub에서 저장소 URL 확인:
1. 방금 만든 저장소 페이지로 이동
2. 초록색 **"Code"** 버튼 클릭
3. **HTTPS** 탭 선택
4. URL 복사 (예: `https://github.com/joolikag/awards-ceremony.git`)

### 터미널에서 실행:

```bash
# 기존 remote가 있다면 제거
git remote remove origin

# 새 remote 추가 (URL을 실제 저장소 URL로 변경)
git remote add origin https://github.com/당신의사용자명/저장소이름.git
```

**예시:**
```bash
git remote add origin https://github.com/joolikag/awards-ceremony.git
```

### 확인:
```bash
git remote -v
```

다음과 같이 보여야 합니다:
```
origin  https://github.com/joolikag/awards-ceremony.git (fetch)
origin  https://github.com/joolikag/awards-ceremony.git (push)
```

---

## 5단계: 브랜치 이름 변경 및 푸시

```bash
# 브랜치를 main으로 변경
git branch -M main

# GitHub에 푸시
git push -u origin main
```

---

## 인증 과정

### 첫 푸시 시:
1. `git push` 실행하면 브라우저가 자동으로 열립니다
2. GitHub 로그인 (이미 로그인되어 있으면 자동 진행)
3. "Authorize Git Credential Manager" 클릭
4. 인증 완료 후 터미널로 돌아가면 자동으로 푸시 진행

---

## 푸시 성공 확인

### 터미널에서:
```
Enumerating objects: 31, done.
Counting objects: 100% (31/31), done.
Delta compression using up to X threads
Compressing objects: 100% (XX/XX), done.
Writing objects: 100% (31/31), XX KiB | XX MiB/s, done.
Total 31 (delta X), reused 0 (delta 0), pack-reused 0
To https://github.com/joolikag/awards-ceremony.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

### GitHub에서:
1. https://github.com/당신의사용자명/awards-ceremony 접속
2. 파일 목록이 보이면 성공! ✅

---

## 문제 해결

### "Repository not found" 에러:
- 저장소 이름이 정확한지 확인
- GitHub 사용자명이 맞는지 확인
- 저장소가 실제로 생성되었는지 확인

### "Authentication failed" 에러:
- 브라우저에서 GitHub 로그인 확인
- Personal Access Token 필요할 수 있음

### URL 확인:
```bash
git remote -v
```
잘못된 URL이면:
```bash
git remote remove origin
git remote add origin 올바른_URL
```

---

## 전체 명령어 한 번에 (복사용)

```bash
# 1. Remote 확인/제거
git remote remove origin

# 2. 새 Remote 추가 (URL을 실제 저장소 URL로 변경!)
git remote add origin https://github.com/당신의사용자명/저장소이름.git

# 3. 확인
git remote -v

# 4. 브랜치 변경
git branch -M main

# 5. 푸시
git push -u origin main
```

---

## 다음 단계 (Vercel 배포)

GitHub에 올리면:
1. https://vercel.com 접속
2. GitHub로 로그인
3. 프로젝트 Import
4. 환경 변수 설정
5. Deploy!

자세한 내용은 `VERCEL_DEPLOY.md` 참고하세요.


