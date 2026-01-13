# 빠른 배포 가이드 (요약)

## Vercel 배포 3단계

### 1. GitHub에 코드 올리기
```bash
git init
git add .
git commit -m "Initial commit"
# GitHub에서 새 저장소 생성 후
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

### 2. Vercel에서 배포
1. https://vercel.com 접속 → GitHub로 로그인
2. "Add New Project" → 저장소 선택
3. **환경 변수 추가** (중요!):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. "Deploy" 클릭

### 3. 완료!
배포된 URL로 어디서나 접속 가능합니다! 🎉


