'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, clearUserSession } from '@/lib/auth';
import { getPolls } from '@/lib/db';
import { DatabasePoll } from '@/types/database';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(getCurrentUser());
  const [polls, setPolls] = useState<DatabasePoll[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 로그인 확인
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }

    setUser(currentUser);
    loadPolls();
  }, [router]);

  const loadPolls = async () => {
    try {
      const pollsList = await getPolls();
      setPolls(pollsList);
    } catch (error) {
      console.error('투표 목록 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearUserSession();
    router.push('/login');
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

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <header className="bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] border-b border-[#2A2A2A] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F4E4BC] bg-clip-text text-transparent">
                🏆 우리들만의 시상식
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                {user.name}님 (가중치: {user.weight}표)
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {user.voted ? (
          <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A] text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-2">투표 완료</h2>
            <p className="text-gray-400">이미 투표하셨습니다.</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-white">진행 중인 시상식</h2>
              <p className="text-gray-400">아래 부문 중 하나를 선택하여 투표하세요</p>
            </div>

            {polls.length === 0 ? (
              <div className="bg-[#1A1A1A] rounded-2xl p-8 text-center border border-[#2A2A2A]">
                <p className="text-gray-400 text-lg">현재 진행 중인 시상식이 없습니다.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {polls.map((poll) => (
                  <Link
                    key={poll.id}
                    href={`/vote/${poll.id}`}
                    className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#D4AF37] transition-all hover:shadow-lg hover:shadow-[#D4AF37]/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{poll.title}</h3>
                    {poll.description && (
                      <p className="text-gray-500 text-sm mb-2">{poll.description}</p>
                    )}
                    <p className="text-gray-400 text-sm mb-4">
                      후보자 {poll.nominees.length}명
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">투표하기 →</span>
                      <span className="text-[#D4AF37] font-semibold">
                        {poll.nominees.reduce((sum, n) => sum + n.vote_count, 0)}표
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
