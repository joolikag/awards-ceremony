'use client';

import { useParams } from 'next/navigation';
import { mockCategories, mockNominees, mockVotes, currentUser } from '@/lib/mockData';
import VotingSection from '@/components/VotingSection';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params.id as string;
  
  const category = mockCategories.find(cat => cat.id === categoryId);
  
  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">부문을 찾을 수 없습니다</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            메인 페이지로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const handleVote = (nomineeId: string) => {
    // 실제로는 서버에 투표를 저장해야 합니다
    console.log(`투표 완료: ${nomineeId}에 ${currentUser.vote_weight}표 추가`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← 메인으로 돌아가기
          </Link>
          <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
          <p className="text-blue-100">{category.description}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <VotingSection
          categoryId={categoryId}
          nominees={mockNominees}
          currentUser={currentUser}
          votes={mockVotes}
          onVote={handleVote}
        />
      </main>
    </div>
  );
}

