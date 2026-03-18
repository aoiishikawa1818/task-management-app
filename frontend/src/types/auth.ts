/**
 * ユーザー情報の基本型
 */
export interface User {
  id: number;
  email: string;
  name: string;
  // 必要に応じて role（権限）や avatarUrl などを追加
}

/**
 * ログインリクエスト（入力データ）
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * ログインレスポンス（APIからの返却値）
 */
export interface LoginResponse {
  user: User;
  token: string; // JWTなどの認証トークン
}

/**
 * 認証状態の型（フロントエンドのState管理用などに便利）
 */
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}