'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setAdminSession } from '@/lib/auth';

// 관리자 비밀번호 (코드에서 직접 설정)
const ADMIN_PASSWORD = 'admin1234';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      setAdminSession();
      router.push('/admin/dashboard');
    } else {
      setError('비밀번호가 올바르지 않습니다.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 text-[#D4AF37]">
            관리자 로그인
          </h1>
          <p className="text-gray-400">관리자 비밀번호를 입력하세요</p>
        </div>

        <div className="bg-[#1A1A1A] rounded-2xl shadow-2xl p-8 border border-[#2A2A2A]">
          <form onSubmit={handleLogin}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                비밀번호
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="w-full px-4 py-3 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                placeholder="비밀번호를 입력하세요"
                autoFocus
              />
              {error && (
                <p className="mt-2 text-sm text-red-400">{error}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-[#0F0F0F] rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              로그인
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => router.push('/login')}
              className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              ← 일반 로그인으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


