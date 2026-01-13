export interface User {
  id: string;
  name: string;
  vote_weight: number; // 사용자의 투표 가중치
}

export interface Category {
  id: string;
  name: string;
  description: string;
  isActive: boolean; // 현재 진행 중인지 여부
}

export interface Nominee {
  id: string;
  name: string;
  categoryId: string;
  description?: string;
  imageUrl?: string;
}

export interface Vote {
  id: string;
  userId: string;
  nomineeId: string;
  categoryId: string;
  voteWeight: number; // 투표 시 사용된 가중치
  createdAt: Date;
}

export interface VoteResult {
  nomineeId: string;
  nomineeName: string;
  totalVotes: number; // 총 투표 수 (가중치 합산)
  voteCount: number; // 투표 횟수
}


