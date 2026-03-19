"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_BASE_URL = "http://localhost:8000";

export default function NewTaskPage() {
  const router = useRouter();

  // --- ステート管理 ---
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- 保存処理 ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title,
          description,
          status,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message = errorData?.detail
          ? typeof errorData.detail === "string"
            ? errorData.detail
            : "入力内容を確認してください"
          : "保存に失敗しました。";
        throw new Error(message);
      }

      router.push("/tasks");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "サーバーとの通信に失敗しました",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* 戻るリンク */}
        <div className="mb-6">
          <Link
            href="/tasks"
            className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline transition-all"
          >
            ← タスク一覧へ戻る
          </Link>
        </div>

        {/* メインフォーム：二重構造を解消 */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700"
        >
          {/* タイトル入力欄 */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              タイトル <span className="text-red-500 text-xs">（必須）</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white"
              placeholder="例：タスク一覧画面のバグ修正"
              required
            />
          </div>

          {/* ステータス選択 */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium mb-2">
              ステータス
            </label>
            <div className="relative">
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white appearance-none cursor-pointer"
              >
                <option value="TODO">未着手 (Todo)</option>
                <option value="DOING">進行中 (Doing)</option>
                <option value="DONE">完了 (Done)</option>
              </select>
              {/* セレクトボックスの矢印アイコン */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* 説明入力欄 */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium mb-2"
            >
              説明
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder-gray-400"
              placeholder="タスクの具体的な内容や、完了条件などを記入してください"
            />
          </div>

          {/* エラー表示 */}
          <div className="min-h-[2.5rem] mt-4">
            {error && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-400 px-4 py-2 rounded text-sm flex items-center animate-pulse">
                <svg
                  className="w-4 h-4 mr-2 inline"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* 保存ボタン */}
          <div className="mt-10 pt-4 border-t border-gray-700">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full font-bold py-3 px-6 rounded-md transition duration-200 shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-400
                ${
                  isLoading
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
            >
              {isLoading ? "保存中..." : "タスクを保存する"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
