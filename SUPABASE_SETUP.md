# Supabase 설정 가이드

## 1. Supabase 프로젝트 생성

1. https://supabase.com 접속
2. "Start your project" 클릭
3. GitHub 계정으로 로그인
4. "New Project" 클릭
5. 프로젝트 정보 입력:
   - Name: awards-ceremony (또는 원하는 이름)
   - Database Password: 안전한 비밀번호 설정
   - Region: 가장 가까운 지역 선택
6. "Create new project" 클릭 (약 2분 소요)

## 2. 환경 변수 설정

프로젝트가 생성되면:

1. Supabase 대시보드에서 "Settings" → "API" 메뉴로 이동
2. 다음 정보를 복사:
   - Project URL
   - anon public key

3. 프로젝트 루트에 `.env.local` 파일 생성:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 3. 데이터베이스 테이블 생성

Supabase 대시보드에서 "SQL Editor"로 이동하여 다음 SQL을 실행:

### users 테이블
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  weight INTEGER NOT NULL DEFAULT 1,
  voted BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 샘플 데이터 (19명)
INSERT INTO users (id, name, weight) VALUES
('user1', '김철수', 1),
('user2', '이영희', 2),
('user3', '박민수', 3),
('user4', '정수진', 1),
('user5', '최동현', 5),
('user6', '강미영', 1),
('user7', '윤태호', 2),
('user8', '임지은', 1),
('user9', '한소희', 3),
('user10', '오준혁', 1),
('user11', '신유진', 2),
('user12', '조성민', 1),
('user13', '배수진', 4),
('user14', '홍길동', 1),
('user15', '김민지', 2),
('user16', '이준호', 1),
('user17', '박서연', 3),
('user18', '최우진', 1),
('user19', '강하늘', 2);
```

### votes 테이블
```sql
CREATE TABLE votes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category_id TEXT NOT NULL,
  nominees JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 샘플 투표 데이터
INSERT INTO votes (id, title, category_id, nominees) VALUES
('vote1', '최고의 캠핑장', 'cat1', '[
  {"id": "nom1", "name": "강원도 평창 캠핑장", "description": "아름다운 산과 계곡", "vote_count": 0},
  {"id": "nom2", "name": "경기도 가평 캠핑장", "description": "서울 근교 접근성 좋음", "vote_count": 0},
  {"id": "nom3", "name": "전라도 무주 캠핑장", "description": "자연 속 힐링", "vote_count": 0},
  {"id": "nom4", "name": "충청도 단양 캠핑장", "description": "드넓은 강변", "vote_count": 0}
]'::jsonb);
```

### vote_records 테이블
```sql
CREATE TABLE vote_records (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT NOT NULL,
  vote_id TEXT NOT NULL,
  nominee_id TEXT NOT NULL,
  vote_weight INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 4. Row Level Security (RLS) 설정

보안을 위해 RLS를 활성화하고 정책을 설정:

```sql
-- users 테이블: 모든 사용자가 읽기 가능
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users are viewable by everyone" ON users FOR SELECT USING (true);

-- votes 테이블: 모든 사용자가 읽기/쓰기 가능
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Votes are viewable by everyone" ON votes FOR SELECT USING (true);
CREATE POLICY "Votes are insertable by everyone" ON votes FOR INSERT WITH CHECK (true);
CREATE POLICY "Votes are updatable by everyone" ON votes FOR UPDATE USING (true);
CREATE POLICY "Votes are deletable by everyone" ON votes FOR DELETE USING (true);

-- vote_records 테이블: 모든 사용자가 읽기/쓰기 가능
ALTER TABLE vote_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Vote records are viewable by everyone" ON vote_records FOR SELECT USING (true);
CREATE POLICY "Vote records are insertable by everyone" ON vote_records FOR INSERT WITH CHECK (true);
```

## 5. 완료!

이제 프로젝트를 실행할 수 있습니다:

```bash
npm install
npm run dev
```


