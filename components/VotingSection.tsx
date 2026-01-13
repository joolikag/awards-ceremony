'use client';

import { useState } from 'react';
import { Nominee, User, Vote } from '@/types';
import { calculateVoteResults, getUserVotedNomineeId } from '@/lib/voteUtils';

interface VotingSectionProps {
  categoryId: string;
  nominees: Nominee[];
  currentUser: User;
  votes: Vote[];
  onVote: (nomineeId: string) => void;
}

export default function VotingSection({
  categoryId,
  nominees,
  currentUser,
  votes,
  onVote,
}: VotingSectionProps) {
  const [localVotes, setLocalVotes] = useState<Vote[]>(votes);
  const categoryNominees = nominees.filter(n => n.categoryId === categoryId);
  const results = calculateVoteResults(localVotes, nominees, categoryId);
  const userVotedNomineeId = getUserVotedNomineeId(localVotes, currentUser.id, categoryId);

  const handleVote = (nomineeId: string) => {
    if (userVotedNomineeId) {
      alert('이미 투표하셨습니다. 한 부문당 한 번만 투표할 수 있습니다.');
      return;
    }

    const newVote: Vote = {
      id: `vote-${Date.now()}`,
      userId: currentUser.id,
      nomineeId,
      categoryId,
      voteWeight: currentUser.vote_weight,
      createdAt: new Date(),
    };

    setLocalVotes([...localVotes, newVote]);
    onVote(nomineeId);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">{currentUser.name}</span>님의 투표 가중치: 
          <span className="font-bold text-blue-900"> {currentUser.vote_weight}표</span>
        </p>
        <p className="text-xs text-blue-600 mt-1">
          한 번 클릭 시 {currentUser.vote_weight}표가 추가됩니다.
        </p>
      </div>

      {userVotedNomineeId && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-yellow-800">
            ✓ 이미 투표하셨습니다. 투표를 변경하려면 새로고침 후 다시 투표해주세요.
          </p>
        </div>
      )}

      <div className="grid gap-4">
        {categoryNominees.map((nominee) => {
          const result = results.find(r => r.nomineeId === nominee.id);
          const totalVotes = result?.totalVotes || 0;
          const voteCount = result?.voteCount || 0;
          const isVoted = userVotedNomineeId === nominee.id;
          const maxVotes = Math.max(...results.map(r => r.totalVotes), 1);

          return (
            <div
              key={nominee.id}
              className="bg-white rounded-lg shadow-md p-5 border-2 border-transparent hover:border-blue-300 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-800 mb-1">
                    {nominee.name}
                  </h4>
                  {nominee.description && (
                    <p className="text-sm text-gray-600">{nominee.description}</p>
                  )}
                </div>
                <button
                  onClick={() => handleVote(nominee.id)}
                  disabled={!!userVotedNomineeId}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                    isVoted
                      ? 'bg-green-500 text-white cursor-not-allowed'
                      : userVotedNomineeId
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
                  }`}
                >
                  {isVoted ? '✓ 투표 완료' : '투표하기'}
                </button>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">
                    총 투표 수: <span className="font-bold text-gray-800">{totalVotes}표</span>
                  </span>
                  <span className="text-gray-500">
                    투표 횟수: {voteCount}회
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(totalVotes / maxVotes) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


