import { supabase } from './supabase';
import { DatabaseUser, DatabasePoll, NomineeData, VoteRecord } from '@/types/database';

/**
 * 모든 사용자 목록 가져오기
 */
export async function getUsers(): Promise<DatabaseUser[]> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('name');

  if (error) {
    console.error('사용자 목록 가져오기 실패:', error);
    return [];
  }

  return data || [];
}

/**
 * 특정 사용자 정보 가져오기
 */
export async function getUserById(userId: string): Promise<DatabaseUser | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('사용자 정보 가져오기 실패:', error);
    return null;
  }

  return data;
}

/**
 * 사용자 투표 상태 업데이트
 */
export async function updateUserVotedStatus(userId: string, voted: boolean): Promise<boolean> {
  const { error } = await supabase
    .from('users')
    .update({ voted })
    .eq('id', userId);

  if (error) {
    console.error('사용자 투표 상태 업데이트 실패:', error);
    return false;
  }

  return true;
}

/**
 * 모든 투표(polls) 목록 가져오기
 */
export async function getPolls(): Promise<DatabasePoll[]> {
  const { data, error } = await supabase
    .from('polls')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('투표 목록 가져오기 실패:', error);
    return [];
  }

  return data || [];
}

// 호환성을 위한 별칭
export const getVotes = getPolls;

/**
 * 특정 투표(poll) 정보 가져오기
 */
export async function getPollById(pollId: string): Promise<DatabasePoll | null> {
  const { data, error } = await supabase
    .from('polls')
    .select('*')
    .eq('id', pollId)
    .single();

  if (error) {
    console.error('투표 정보 가져오기 실패:', error);
    return null;
  }

  return data;
}

// 호환성을 위한 별칭
export const getVoteById = getPollById;

/**
 * 투표(poll) 생성/수정
 */
export async function upsertPoll(poll: Partial<DatabasePoll>): Promise<boolean> {
  const { error } = await supabase
    .from('polls')
    .upsert(poll, { onConflict: 'id' });

  if (error) {
    console.error('투표 저장 실패:', error);
    return false;
  }

  return true;
}

// 호환성을 위한 별칭
export const upsertVote = upsertPoll;

/**
 * 투표(poll) 삭제
 */
export async function deletePoll(pollId: string): Promise<boolean> {
  const { error } = await supabase
    .from('polls')
    .delete()
    .eq('id', pollId);

  if (error) {
    console.error('투표 삭제 실패:', error);
    return false;
  }

  return true;
}

// 호환성을 위한 별칭
export const deleteVote = deletePoll;

/**
 * 투표 기록 추가
 */
export async function addVoteRecord(record: Omit<VoteRecord, 'id' | 'created_at'>): Promise<boolean> {
  const { error } = await supabase
    .from('vote_records')
    .insert(record);

  if (error) {
    console.error('투표 기록 추가 실패:', error);
    return false;
  }

  return true;
}

/**
 * 특정 투표의 모든 투표 기록 가져오기
 */
export async function getVoteRecords(pollId: string): Promise<VoteRecord[]> {
  const { data, error } = await supabase
    .from('vote_records')
    .select('*')
    .eq('poll_id', pollId);

  if (error) {
    console.error('투표 기록 가져오기 실패:', error);
    return [];
  }

  return data || [];
}

/**
 * 후보자 득표수 업데이트 (투표 시 호출)
 */
export async function updateNomineeVoteCount(
  pollId: string,
  nomineeId: string,
  voteWeight: number
): Promise<boolean> {
  // 먼저 현재 투표 정보 가져오기
  const poll = await getPollById(pollId);
  if (!poll) return false;

  // 후보자 찾아서 득표수 업데이트
  const updatedNominees = poll.nominees.map((nominee) => {
    if (nominee.id === nomineeId) {
      return {
        ...nominee,
        vote_count: nominee.vote_count + voteWeight,
      };
    }
    return nominee;
  });

  // 투표 정보 업데이트
  const { error } = await supabase
    .from('polls')
    .update({ 
      nominees: updatedNominees,
      updated_at: new Date().toISOString()
    })
    .eq('id', pollId);

  if (error) {
    console.error('득표수 업데이트 실패:', error);
    return false;
  }

  return true;
}

