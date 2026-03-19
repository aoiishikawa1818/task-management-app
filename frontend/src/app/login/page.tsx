'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const API_BASE_URL = 'http://localhost:8000';

export default function LoginPage() {
  //const error: string | null = null;
  const router = useRouter();

  // 入力値を管理するステート
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // ログイン処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // リロード防止
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        setError(errorData?.detail || 'ログインに失敗しました');
        return;
      }

      // 成功したらタスク一覧へ
      router.push('/tasks');
    } catch (err) {
      setError('サーバーとの通信に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white font-sans">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-blue-400">ログイン</h1>
      
      <div className="w-full max-w-sm rounded-xl bg-gray-800 p-8 shadow-2xl border border-gray-700">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block ml-1">メールアドレス</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mail@example.com" 
                required
                className="w-full rounded-lg bg-gray-700 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block ml-1">パスワード</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required
                className="w-full rounded-lg bg-gray-700 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:border-blue-500"
              />
            </div>
          </div>

          {/* エラー表示 */}
          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-400 text-sm rounded-lg flex items-center gap-2 animate-pulse">
              <span className="font-bold">⚠️</span> {error}
            </div>
          )}

          {/* ボタンエリア */}
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full rounded-lg py-3 font-bold shadow-lg transition-all active:scale-95 
                ${isLoading 
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-500 hover:shadow-blue-500/20'
                }`}
            >
              {isLoading ? 'ログイン中...' : 'ログイン'}
            </button>
          </div>

        </form>
      </div>
      
      <p className="mt-8 text-gray-500 text-sm">
        &copy; 2026 Team Work-Room-A
      </p>
    </div>
  );
}