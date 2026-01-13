import { User, Category, Nominee, Vote } from '@/types';

// Mock 사용자 데이터
export const mockUsers: User[] = [
  { id: 'user1', name: '김철수', vote_weight: 1 },
  { id: 'user2', name: '이영희', vote_weight: 2 },
  { id: 'user3', name: '박민수', vote_weight: 3 },
  { id: 'user4', name: '정수진', vote_weight: 1 },
  { id: 'user5', name: '최동현', vote_weight: 5 },
];

// Mock 시상식 부문 데이터
export const mockCategories: Category[] = [
  {
    id: 'cat1',
    name: '최고의 캠핑장',
    description: '올해 가장 인기 있었던 캠핑장을 선정합니다',
    isActive: true,
  },
  {
    id: 'cat2',
    name: '베스트 캠핑 장비',
    description: '가장 유용했던 캠핑 장비를 뽑습니다',
    isActive: true,
  },
  {
    id: 'cat3',
    name: '최고의 캠핑 사진',
    description: '가장 아름다운 캠핑 사진을 선정합니다',
    isActive: true,
  },
  {
    id: 'cat4',
    name: '캠핑 레시피 대회',
    description: '가장 맛있는 캠핑 요리를 뽑습니다',
    isActive: false,
  },
];

// Mock 후보자 데이터
export const mockNominees: Nominee[] = [
  // 최고의 캠핑장
  { id: 'nom1', name: '강원도 평창 캠핑장', categoryId: 'cat1', description: '아름다운 산과 계곡이 있는 캠핑장' },
  { id: 'nom2', name: '경기도 가평 캠핑장', categoryId: 'cat1', description: '서울 근교 접근성 좋은 캠핑장' },
  { id: 'nom3', name: '전라도 무주 캠핑장', categoryId: 'cat1', description: '자연 속에서 힐링하기 좋은 캠핑장' },
  { id: 'nom4', name: '충청도 단양 캠핑장', categoryId: 'cat1', description: '드넓은 강변의 캠핑장' },
  
  // 베스트 캠핑 장비
  { id: 'nom5', name: '프리미엄 텐트', categoryId: 'cat2', description: '방수와 통풍이 뛰어난 텐트' },
  { id: 'nom6', name: '파이어 스토브', categoryId: 'cat2', description: '가볍고 효율적인 화로' },
  { id: 'nom7', name: 'LED 캠핑 랜턴', categoryId: 'cat2', description: '밝고 오래가는 랜턴' },
  { id: 'nom8', name: '캠핑 체어', categoryId: 'cat2', description: '편안한 캠핑 의자' },
  
  // 최고의 캠핑 사진
  { id: 'nom9', name: '일출 사진', categoryId: 'cat3', description: '아침 일출을 담은 사진' },
  { id: 'nom10', name: '야경 사진', categoryId: 'cat3', description: '밤하늘과 별을 담은 사진' },
  { id: 'nom11', name: '가족 사진', categoryId: 'cat3', description: '가족과 함께한 추억 사진' },
  { id: 'nom12', name: '자연 사진', categoryId: 'cat3', description: '아름다운 자연 풍경 사진' },
];

// Mock 투표 데이터 (초기 투표 기록)
export const mockVotes: Vote[] = [
  { id: 'vote1', userId: 'user1', nomineeId: 'nom1', categoryId: 'cat1', voteWeight: 1, createdAt: new Date('2024-01-15') },
  { id: 'vote2', userId: 'user2', nomineeId: 'nom1', categoryId: 'cat1', voteWeight: 2, createdAt: new Date('2024-01-16') },
  { id: 'vote3', userId: 'user3', nomineeId: 'nom2', categoryId: 'cat1', voteWeight: 3, createdAt: new Date('2024-01-17') },
  { id: 'vote4', userId: 'user5', nomineeId: 'nom2', categoryId: 'cat1', voteWeight: 5, createdAt: new Date('2024-01-18') },
  { id: 'vote5', userId: 'user1', nomineeId: 'nom5', categoryId: 'cat2', voteWeight: 1, createdAt: new Date('2024-01-19') },
  { id: 'vote6', userId: 'user2', nomineeId: 'nom6', categoryId: 'cat2', voteWeight: 2, createdAt: new Date('2024-01-20') },
];

// 현재 로그인한 사용자 (임시)
export const currentUser: User = mockUsers[0]; // 김철수 (vote_weight: 1)


