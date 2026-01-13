import { createClient } from '@supabase/supabase-js';

// Supabase 설정
// 실제 사용 시 환경 변수로 설정하세요
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// placeholder 값이거나 빈 값인지 확인
const isValidUrl = supabaseUrl && 
  supabaseUrl !== 'your_supabase_project_url_here' && 
  (supabaseUrl.startsWith('http://') || supabaseUrl.startsWith('https://'));

if (!isValidUrl || !supabaseAnonKey || supabaseAnonKey === 'your_supabase_anon_key_here') {
  console.warn('⚠️ Supabase 환경 변수가 설정되지 않았습니다.');
  console.warn('📝 .env.local 파일에 실제 Supabase URL과 Key를 입력하세요.');
  console.warn('   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co');
  console.warn('   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key');
}

// 유효한 URL이 있을 때만 클라이언트 생성
export const supabase = isValidUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'placeholder-key');

