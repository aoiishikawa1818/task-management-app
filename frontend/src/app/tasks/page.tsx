'use client';

export default function TaskListPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      <div className="mx-auto mb-8 flex max-w-4xl items-center justify-between">
        <h1 className="text-3xl font-bold">タスク一覧</h1>
        <button className="rounded bg-gray-700 px-4 py-2 text-sm transition-colors hover:bg-gray-600">
          ログアウト
        </button>
      </div>

      <div className="mx-auto max-w-4xl">
        {/* 操作ボタン */}
        <div className="mb-6 flex justify-end">
          <button className="rounded-lg bg-blue-600 px-6 py-2 font-bold text-white shadow-md transition-colors hover:bg-blue-500">
            + 新規タスク
          </button>
        </div>

        {/* 一覧表示領域の枠 (ここを一つにまとめました) */}
        <main className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-xl">
          {/* テーブルヘッダー */}
          <div className="grid grid-cols-12 gap-4 border-b border-gray-800 bg-gray-800/50 p-4 font-bold text-gray-300">
            <div className="col-span-6">タスク名</div>
            <div className="col-span-3 text-center">ステータス</div>
            <div className="col-span-3 text-right">期限</div>
          </div>

        {/* リスト表示エリア（中身） */}
        <div className="flex min-h-[300px] flex-col items-center justify-center p-12 text-center">
          <p className="text-gray-400">タスクがありません</p>
          <p className="text-xs text-gray-500 mt-2">新しいタスクを追加してみましょう！</p>
        </div>
        </main>
        </div>
      </div>
    
  );
}