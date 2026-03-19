'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const API_BASE_URL = 'http://localhost:8000';

export default function TaskPage() {
  const router = useRouter();

  // 入力値を管理するステート（statusを追加）
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('todo'); // 初期値はtodo
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // タスク保存処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, status }),
      });

      if (!response.ok) {
        setError('保存に失敗しました');
        return;
      }
      
      // 保存後の処理（例：一覧に戻るなど）
      router.refresh();
    } catch (err) {
      setError('サーバーとの通信に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white font-sans">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-blue-400">タスク作成</h1>
      
      <div className="w-full max-w-sm rounded-xl bg-gray-800 p-8 shadow-2xl border border-gray-700">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-4">
            {/* タスク名入力 */}
            <div>
              <label className="text-xs text-gray-400 mb-1 block ml-1">タスク名</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="タスクを入力..." 
                required
                className="w-full rounded-lg bg-gray-700 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:border-blue-500"
              />
            </div>

            {/* ★ ここに option を含む select を追加 ★ */}
            <div>
              <label className="text-xs text-gray-400 mb-1 block ml-1">ステータス</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg bg-gray-700 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:border-blue-500 cursor-pointer"
              >
                <option value="todo">未着手 (Todo)</option>
                <option value="in_progress">進行中 (In Progress)</option>
                <option value="done">完了 (Done)</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-400 text-sm rounded-lg">
              ⚠️ {error}
            </div>
          )}

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full rounded-lg py-3 font-bold shadow-lg transition-all active:scale-95 
                ${isLoading ? 'bg-gray-600' : 'bg-blue-600 hover:bg-blue-500'}`}
            >
              {isLoading ? '保存中...' : 'タスクを保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}