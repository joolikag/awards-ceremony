'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAdmin, clearAdminSession } from '@/lib/auth';
import { getPolls, getUsers, upsertPoll, deletePoll } from '@/lib/db';
import { DatabasePoll, DatabaseUser, NomineeData } from '@/types/database';

export default function AdminDashboard() {
  const router = useRouter();
  const [polls, setPolls] = useState<DatabasePoll[]>([]);
  const [users, setUsers] = useState<DatabaseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPoll, setSelectedPoll] = useState<DatabasePoll | null>(null);
  const [showPollForm, setShowPollForm] = useState(false);
  const [editingPoll, setEditingPoll] = useState<Partial<DatabasePoll> | null>(null);

  useEffect(() => {
    if (!isAdmin()) {
      router.push('/admin/login');
      return;
    }

    loadData();
    
    // 실시간 업데이트를 위한 인터벌
    const interval = setInterval(loadData, 3000); // 3초마다 업데이트
    return () => clearInterval(interval);
  }, [router]);

  const loadData = async () => {
    try {
      const [pollsList, usersList] = await Promise.all([
        getPolls(),
        getUsers(),
      ]);
      setPolls(pollsList);
      setUsers(usersList);
    } catch (error) {
      console.error('데이터 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAdminSession();
    router.push('/admin/login');
  };

  const handleCreatePoll = () => {
    setEditingPoll({
      title: '',
      description: '',
      nominees: [],
    });
    setShowPollForm(true);
  };

  const handleEditPoll = (poll: DatabasePoll) => {
    setEditingPoll(poll);
    setShowPollForm(true);
  };

  const handleDeletePoll = async (pollId: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    const success = await deletePoll(pollId);
    if (success) {
      loadData();
    }
  };

  const handleSavePoll = async () => {
    if (!editingPoll || !editingPoll.title) {
      alert('투표 제목을 입력하세요.');
      return;
    }

    const pollData: Partial<DatabasePoll> = {
      ...editingPoll,
      id: editingPoll.id || `poll-${Date.now()}`,
    };

    const success = await upsertPoll(pollData);
    if (success) {
      setShowPollForm(false);
      setEditingPoll(null);
      loadData();
    }
  };

  const addNominee = () => {
    if (!editingPoll) return;
    const newNominee: NomineeData = {
      id: `nom-${Date.now()}`,
      name: '',
      description: '',
      vote_count: 0,
    };
    setEditingPoll({
      ...editingPoll,
      nominees: [...(editingPoll.nominees || []), newNominee],
    });
  };

  const removeNominee = (index: number) => {
    if (!editingPoll) return;
    const updatedNominees = [...(editingPoll.nominees || [])];
    updatedNominees.splice(index, 1);
    setEditingPoll({
      ...editingPoll,
      nominees: updatedNominees,
    });
  };

  const updateNominee = (index: number, field: keyof NomineeData, value: string) => {
    if (!editingPoll) return;
    const updatedNominees = [...(editingPoll.nominees || [])];
    updatedNominees[index] = { ...updatedNominees[index], [field]: value };
    setEditingPoll({
      ...editingPoll,
      nominees: updatedNominees,
    });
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

  const totalVotes = polls.reduce((sum, poll) => 
    sum + poll.nominees.reduce((s, n) => s + n.vote_count, 0), 0
  );
  const votedUsers = users.filter(u => u.voted).length;

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <header className="bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] border-b border-[#2A2A2A] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#D4AF37]">관리자 대시보드</h1>
              <p className="text-sm text-gray-400 mt-1">실시간 투표 현황</p>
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

      {/* Stats */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#1A1A1A] rounded-lg p-4 border border-[#2A2A2A]">
            <p className="text-sm text-gray-400">총 투표 수</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{totalVotes.toLocaleString()}표</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-lg p-4 border border-[#2A2A2A]">
            <p className="text-sm text-gray-400">투표 완료 사용자</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{votedUsers}/{users.length}명</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-lg p-4 border border-[#2A2A2A]">
            <p className="text-sm text-gray-400">진행 중인 투표</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{polls.length}개</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mb-6">
          <button
            onClick={handleCreatePoll}
            className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-[#0F0F0F] rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            + 새 투표 만들기
          </button>
        </div>

        {/* Polls List */}
        <div className="space-y-4">
          {polls.map((poll) => {
            const totalVoteCount = poll.nominees.reduce((sum, n) => sum + n.vote_count, 0);
            return (
              <div key={poll.id} className="bg-[#1A1A1A] rounded-lg p-6 border border-[#2A2A2A]">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{poll.title}</h3>
                    {poll.description && (
                      <p className="text-gray-500 text-sm mb-1">{poll.description}</p>
                    )}
                    <p className="text-gray-400 text-sm">
                      후보자 {poll.nominees.length}명 | 총 {totalVoteCount.toLocaleString()}표
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditPoll(poll)}
                      className="px-4 py-2 bg-[#2A2A2A] text-[#D4AF37] rounded-lg hover:bg-[#3A3A3A] transition-colors"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDeletePoll(poll.id)}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                    >
                      삭제
                    </button>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-2">
                  {poll.nominees
                    .sort((a, b) => b.vote_count - a.vote_count)
                    .map((nominee, idx) => {
                      const percentage = totalVoteCount > 0 
                        ? (nominee.vote_count / totalVoteCount) * 100 
                        : 0;
                      return (
                        <div key={nominee.id} className="bg-[#2A2A2A] rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <span className="text-[#D4AF37] font-bold">#{idx + 1}</span>
                              <span className="text-white font-semibold">{nominee.name}</span>
                            </div>
                            <span className="text-[#D4AF37] font-bold">
                              {nominee.vote_count.toLocaleString()}표 ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="w-full bg-[#1A1A1A] rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-[#D4AF37] to-[#B8941E] h-2 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Poll Form Modal */}
      {showPollForm && editingPoll && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#1A1A1A] rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4">
              {editingPoll.id ? '투표 수정' : '새 투표 만들기'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  투표 제목
                </label>
                <input
                  type="text"
                  value={editingPoll.title || ''}
                  onChange={(e) => setEditingPoll({ ...editingPoll, title: e.target.value })}
                  className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  placeholder="예: 최고의 캠핑장"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  투표 설명 (선택사항)
                </label>
                <input
                  type="text"
                  value={editingPoll.description || ''}
                  onChange={(e) => setEditingPoll({ ...editingPoll, description: e.target.value })}
                  className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  placeholder="예: 올해 가장 인기 있었던 캠핑장을 선정합니다"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-300">
                    후보자 목록
                  </label>
                  <button
                    onClick={addNominee}
                    className="px-3 py-1 bg-[#2A2A2A] text-[#D4AF37] rounded-lg hover:bg-[#3A3A3A] text-sm"
                  >
                    + 후보자 추가
                  </button>
                </div>
                <div className="space-y-2">
                  {editingPoll.nominees?.map((nominee, index) => (
                    <div key={nominee.id} className="bg-[#2A2A2A] rounded-lg p-3">
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={nominee.name}
                          onChange={(e) => updateNominee(index, 'name', e.target.value)}
                          className="flex-1 px-3 py-2 bg-[#1A1A1A] border border-[#3A3A3A] rounded text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                          placeholder="후보자 이름"
                        />
                        <button
                          onClick={() => removeNominee(index)}
                          className="px-3 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 text-sm"
                        >
                          삭제
                        </button>
                      </div>
                      <input
                        type="text"
                        value={nominee.description || ''}
                        onChange={(e) => updateNominee(index, 'description', e.target.value)}
                        className="w-full px-3 py-2 bg-[#1A1A1A] border border-[#3A3A3A] rounded text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        placeholder="설명 (선택사항)"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSavePoll}
                  className="flex-1 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-[#0F0F0F] rounded-lg font-semibold hover:shadow-lg"
                >
                  저장
                </button>
                <button
                  onClick={() => {
                    setShowPollForm(false);
                    setEditingPoll(null);
                  }}
                  className="px-6 py-3 bg-[#2A2A2A] text-gray-400 rounded-lg hover:bg-[#3A3A3A]"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

