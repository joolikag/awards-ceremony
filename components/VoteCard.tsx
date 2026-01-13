'use client';

import { Nominee, User } from '@/types';
import Image from 'next/image';

interface VoteCardProps {
  nominee: Nominee;
  currentUser: User;
  totalVotes: number; // 현재 득표수 (가중치 합산)
  isVoted: boolean; // 현재 사용자가 이미 투표했는지 여부
  onVote: (nomineeId: string) => void;
}

export default function VoteCard({
  nominee,
  currentUser,
  totalVotes,
  isVoted,
  onVote,
}: VoteCardProps) {
  const handleVote = () => {
    if (isVoted) {
      alert('이미 투표하셨습니다.');
      return;
    }

    // 현재 로그인한 유저의 weight 값을 가져와서 득표수에 합산
    const userWeight = currentUser.vote_weight;
    
    // onVote 콜백을 통해 부모 컴포넌트에 투표 정보 전달
    onVote(nominee.id);
    
    console.log(`${nominee.name}에 ${userWeight}표 추가됨 (총 득표수: ${totalVotes + userWeight}표)`);
  };

  const maxVotes = Math.max(totalVotes, 1);
  const percentage = Math.min((totalVotes / maxVotes) * 100, 100);

  return (
    <div className="bg-[#1A1A1A] rounded-2xl shadow-lg overflow-hidden border-2 border-[#2A2A2A] hover:border-[#D4AF37] transition-all">
      {/* 후보자 사진 */}
      <div className="relative w-full h-48 bg-[#2A2A2A]">
        {nominee.imageUrl ? (
          <Image
            src={nominee.imageUrl}
            alt={nominee.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A]">
            <span className="text-6xl">🏆</span>
          </div>
        )}
      </div>

      {/* 후보자 정보 */}
      <div className="p-5">
        {/* 후보자 이름 */}
        <h3 className="text-xl font-bold text-white mb-2">
          {nominee.name}
        </h3>

        {/* 설명 (있는 경우) */}
        {nominee.description && (
          <p className="text-sm text-gray-400 mb-4">
            {nominee.description}
          </p>
        )}

        {/* 현재 득표수 */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">현재 득표수</span>
            <span className="text-2xl font-bold text-[#D4AF37]">
              {totalVotes.toLocaleString()}표
            </span>
          </div>
          <div className="w-full bg-[#2A2A2A] rounded-full h-2">
            <div
              className="bg-gradient-to-r from-[#D4AF37] to-[#B8941E] h-2 rounded-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* 투표하기 버튼 */}
        <button
          onClick={handleVote}
          disabled={isVoted}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
            isVoted
              ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-[#0F0F0F] hover:shadow-lg hover:shadow-[#D4AF37]/30 active:scale-95'
          }`}
        >
          {isVoted ? (
            '✓ 투표 완료'
          ) : (
            <>
              투표하기 (+{currentUser.vote_weight}표)
            </>
          )}
        </button>

        {/* 투표 가중치 정보 */}
        {!isVoted && (
          <p className="text-xs text-gray-500 mt-2 text-center">
            클릭 시 {currentUser.name}님의 가중치({currentUser.vote_weight}표)만큼 추가됩니다
          </p>
        )}
      </div>
    </div>
  );
}

