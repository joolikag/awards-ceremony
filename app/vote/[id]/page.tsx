'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getPollById, updateNomineeVoteCount, addVoteRecord, updateUserVotedStatus } from '@/lib/db';
import { DatabasePoll } from '@/types/database';
import VoteCard from '@/components/VoteCard';
import Image from 'next/image';

export default function VotePage() {
  const params = useParams();
  const router = useRouter();
  const pollId = params.id as string;

  const [user, setUser] = useState(getCurrentUser());
  const [poll, setPoll] = useState<DatabasePoll | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }

    if (currentUser.voted) {
      router.push('/');
      return;
    }

    setUser(currentUser);
    loadPoll();
  }, [pollId, router]);

  const loadPoll = async () => {
    try {
      const pollData = await getPollById(pollId);
      setPoll(pollData);
    } catch (error) {
      console.error('투표 정보 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (nomineeId: string) => {
    if (!user || !poll || voting) return;

    setVoting(true);

    try {
      // 1. 득표수 업데이트 (weight만큼 추가)
      await updateNomineeVoteCount(pollId, nomineeId, user.weight);

      // 2. 투표 기록 추가
      await addVoteRecord({
        user_id: user.id,
        poll_id: pollId,
        nominee_id: nomineeId,
        vote_weight: user.weight,
      });

      // 3. 사용자 투표 상태 업데이트 (voted = true)
      await updateUserVotedStatus(user.id, true);

      // 4. 로컬 상태 업데이트
      const updatedPoll = await getPollById(pollId);
      setPoll(updatedPoll);

      // 5. 사용자 정보 업데이트
      const updatedUser = { ...user, voted: true };
      setUser(updatedUser);

      alert('투표가 완료되었습니다!');
      router.push('/');
    } catch (error) {
      console.error('투표 처리 실패:', error);
      alert('투표 처리 중 오류가 발생했습니다.');
    } finally {
      setVoting(false);
    }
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

  if (!poll || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">투표를 찾을 수 없습니다</h1>
          <button
            onClick={() => router.push('/')}
            className="text-[#D4AF37] hover:underline"
          >
            메인으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <header className="bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] border-b border-[#2A2A2A] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/')}
            className="text-gray-400 hover:text-[#D4AF37] transition-colors mb-2"
          >
            ← 메인으로 돌아가기
          </button>
          <h1 className="text-2xl font-bold text-white">{poll.title}</h1>
          {poll.description && (
            <p className="text-gray-400 text-sm mt-1">{poll.description}</p>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#B8941E]/10 border border-[#D4AF37]/30 rounded-lg p-4 mb-6">
          <p className="text-sm text-[#D4AF37]">
            <span className="font-semibold text-white">{user.name}</span>님의 투표 가중치: 
            <span className="font-bold text-[#D4AF37]"> {user.weight}표</span>
          </p>
          <p className="text-xs text-[#D4AF37]/70 mt-1">
            한 번 클릭 시 {user.weight}표가 추가됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {poll.nominees.map((nominee) => (
            <VoteCard
              key={nominee.id}
              nominee={{
                id: nominee.id,
                name: nominee.name,
                categoryId: pollId,
                description: nominee.description,
                imageUrl: nominee.image_url,
              }}
              currentUser={{
                id: user.id,
                name: user.name,
                vote_weight: user.weight,
              }}
              totalVotes={nominee.vote_count}
              isVoted={false}
              onVote={handleVote}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

