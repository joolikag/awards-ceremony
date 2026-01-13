'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUsers } from '@/lib/db';
import { setUserSession } from '@/lib/auth';
import { DatabaseUser } from '@/types/database';

export default function LoginPage() {
  const router = useRouter();
  const [users, setUsers] = useState<DatabaseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const usersList = await getUsers();
      setUsers(usersList);
    } catch (error) {
      console.error('사용자 목록 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!selectedUserId) {
      alert('이름을 선택해주세요.');
      return;
    }

    const selectedUser = users.find(u => u.id === selectedUserId);
    if (!selectedUser) return;

    // 이미 투표한 사용자는 로그인 불가
    if (selectedUser.voted) {
      alert('이미 투표하신 사용자입니다.');
      return;
    }

    // 세션 저장
    setUserSession({
      id: selectedUser.id,
      name: selectedUser.name,
      weight: selectedUser.weight,
      voted: selectedUser.voted,
    });

    // 메인 페이지로 이동
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-400">로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F] px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#D4AF37] to-[#F4E4BC] bg-clip-text text-transparent">
            🏆 우리들만의 시상식
          </h1>
          <p className="text-gray-400">이름을 선택하여 로그인하세요</p>
        </div>

        <div className="bg-[#1A1A1A] rounded-2xl shadow-2xl p-6 border border-[#2A2A2A]">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              이름 선택
            </label>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {users.map((user) => (
                <button
                  key={user.id}
                  onClick={() => setSelectedUserId(user.id)}
                  disabled={user.voted}
                  className={`w-full text-left p-4 rounded-lg transition-all ${
                    selectedUserId === user.id
                      ? 'bg-[#D4AF37] text-[#0F0F0F] font-semibold'
                      : user.voted
                      ? 'bg-[#2A2A2A] text-gray-500 cursor-not-allowed'
                      : 'bg-[#2A2A2A] text-white hover:bg-[#3A3A3A]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{user.name}</span>
                    <div className="flex items-center gap-2">
                      {user.voted && (
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                          투표 완료
                        </span>
                      )}
                      <span className="text-xs opacity-70">가중치: {user.weight}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleLogin}
            disabled={!selectedUserId}
            className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
              selectedUserId
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-[#0F0F0F] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-[#2A2A2A] text-gray-500 cursor-not-allowed'
            }`}
          >
            로그인
          </button>

          <div className="mt-4 text-center">
            <button
              onClick={() => router.push('/admin/login')}
              className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              관리자 로그인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


