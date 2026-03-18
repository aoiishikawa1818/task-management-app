'use client';

export default function TaskListPage() {
  // まだデータがない「空状態」を想定した表示も含めています
  const tasks: any[] = [];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">タスク一覧（一覧画面の土台）</h1>
      <div className="border border-gray-700 rounded-lg p-4">
        <p>ここにAPIで取得したデータが並ぶ予定です。</p>
      </div>
    </div>
  );
}
