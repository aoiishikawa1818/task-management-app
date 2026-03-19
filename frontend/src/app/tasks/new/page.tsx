'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

type Task = {
  id: number;
  title: string;
  description: string | null;
  status: 'todo' | 'doing' | 'done';
  user_id: number;
  created_at?: string;
  updated_at?: string;
};

export default function TasksPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      setError(null);
      setIsLoading(true);

      try {
        const response = await fetch(`${API_BASE_URL}/tasks`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.status === 401) {
          router.push('/login');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          setError(errorData?.detail || 'タスク一覧の取得に失敗しました');
          return;
        }

        const data = await response.json();

        // API の返却形式が配列そのものならそのまま使う
        // もし { tasks: [...] } の形なら data.tasks に変更する
        setTasks(Array.isArray(data) ? data : []);
      } catch {
        setError('サーバーとの通信に失敗しました');
      } finally {
        setIsLoading(false);
      }
    };

    void fetchTasks();
  }, [router]);

  const handleMoveToNewTask = () => {
    router.push('/tasks/new');
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // 通信失敗でも画面上はログイン画面へ戻す
    } finally {
      router.push('/login');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-900">タスク一覧</h1>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleMoveToNewTask}
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              新規作成
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded bg-zinc-700 px-4 py-2 text-white hover:bg-zinc-800"
            >
              ログアウト
            </button>
          </div>
        </div>

        {isLoading && (
          <p className="rounded bg-white p-4 text-zinc-600 shadow">
            読み込み中...
          </p>
        )}

        {error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!isLoading && !error && tasks.length === 0 && (
          <p className="rounded bg-white p-4 text-zinc-600 shadow">
            タスクがありません
          </p>
        )}

        {!isLoading && !error && tasks.length > 0 && (
          <ul className="space-y-4">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-zinc-900">
                    {task.title}
                  </h2>
                  <span className="rounded bg-zinc-100 px-2 py-1 text-sm text-zinc-700">
                    {task.status}
                  </span>
                </div>

                <p className="text-sm text-zinc-600">
                  {task.description || '説明はありません'}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}