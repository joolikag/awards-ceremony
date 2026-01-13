'use client';

import Cookies from 'js-cookie';

const USER_COOKIE_KEY = 'awards_user_id';
const ADMIN_COOKIE_KEY = 'awards_admin';

export interface SessionUser {
  id: string;
  name: string;
  weight: number;
  voted: boolean;
}

/**
 * 현재 로그인한 사용자 정보 가져오기
 */
export function getCurrentUser(): SessionUser | null {
  const userId = Cookies.get(USER_COOKIE_KEY);
  if (!userId) return null;

  // 쿠키에서 사용자 정보 가져오기 (실제로는 Supabase에서 가져와야 함)
  const userData = Cookies.get(`user_${userId}`);
  if (!userData) return null;

  try {
    return JSON.parse(userData);
  } catch {
    return null;
  }
}

/**
 * 사용자 로그인 (세션 저장)
 */
export function setUserSession(user: SessionUser) {
  Cookies.set(USER_COOKIE_KEY, user.id, { expires: 7 }); // 7일간 유지
  Cookies.set(`user_${user.id}`, JSON.stringify(user), { expires: 7 });
}

/**
 * 사용자 로그아웃
 */
export function clearUserSession() {
  const userId = Cookies.get(USER_COOKIE_KEY);
  if (userId) {
    Cookies.remove(USER_COOKIE_KEY);
    Cookies.remove(`user_${userId}`);
  }
}

/**
 * 관리자 로그인 확인
 */
export function isAdmin(): boolean {
  return Cookies.get(ADMIN_COOKIE_KEY) === 'true';
}

/**
 * 관리자 세션 설정
 */
export function setAdminSession() {
  Cookies.set(ADMIN_COOKIE_KEY, 'true', { expires: 1 }); // 1일간 유지
}

/**
 * 관리자 세션 제거
 */
export function clearAdminSession() {
  Cookies.remove(ADMIN_COOKIE_KEY);
}


