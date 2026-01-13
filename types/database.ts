export interface DatabaseUser {
  id: string;
  name: string;
  weight: number; // 투표권 수
  voted: boolean; // 투표 여부
  created_at?: string;
}

export interface DatabasePoll {
  id: string;
  title: string; // 투표 제목
  description?: string; // 투표 설명
  nominees: NomineeData[]; // 후보자 리스트
  created_at?: string;
  updated_at?: string;
}

// 호환성을 위한 별칭
export type DatabaseVote = DatabasePoll;

export interface NomineeData {
  id: string;
  name: string;
  description?: string;
  image_url?: string;
  vote_count: number; // 득표수
}

export interface VoteRecord {
  id: string;
  user_id: string;
  poll_id: string; // vote_id에서 poll_id로 변경
  nominee_id: string;
  vote_weight: number;
  created_at?: string;
}

