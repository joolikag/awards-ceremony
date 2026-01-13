import { Vote, VoteResult, Nominee } from '@/types';

/**
 * 특정 부문의 투표 결과를 계산합니다
 */
export function calculateVoteResults(
  votes: Vote[],
  nominees: Nominee[],
  categoryId: string
): VoteResult[] {
  const categoryVotes = votes.filter(vote => vote.categoryId === categoryId);
  const categoryNominees = nominees.filter(nominee => nominee.categoryId === categoryId);

  const results: VoteResult[] = categoryNominees.map(nominee => {
    const nomineeVotes = categoryVotes.filter(vote => vote.nomineeId === nominee.id);
    const totalVotes = nomineeVotes.reduce((sum, vote) => sum + vote.voteWeight, 0);
    const voteCount = nomineeVotes.length;

    return {
      nomineeId: nominee.id,
      nomineeName: nominee.name,
      totalVotes,
      voteCount,
    };
  });

  // 총 투표 수 기준으로 내림차순 정렬
  return results.sort((a, b) => b.totalVotes - a.totalVotes);
}

/**
 * 사용자가 특정 후보자에게 투표했는지 확인합니다
 */
export function hasUserVoted(
  votes: Vote[],
  userId: string,
  categoryId: string
): boolean {
  return votes.some(
    vote => vote.userId === userId && vote.categoryId === categoryId
  );
}

/**
 * 사용자가 특정 후보자에게 투표했는지 확인합니다
 */
export function getUserVotedNomineeId(
  votes: Vote[],
  userId: string,
  categoryId: string
): string | null {
  const vote = votes.find(
    vote => vote.userId === userId && vote.categoryId === categoryId
  );
  return vote ? vote.nomineeId : null;
}


