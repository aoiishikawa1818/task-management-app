export default function TaskListPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">タスク一覧</h1>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 transition-colors">
              新規作成
            </button>
            <button className="px-4 py-2 rounded-md border border-gray-600 hover:bg-gray-800 transition-colors">
              ログアウト
            </button>
          </div>
        </div>

        <div className="border border-gray-700 rounded-lg overflow-hidden bg-gray-800">
          <div className="grid grid-cols-3 gap-4 px-4 py-3 border-b border-gray-700 text-sm font-semibold text-gray-300">
            <div>タスク名</div>
            <div>ステータス</div>
            <div>説明</div>
          </div>

          <div className="px-4 py-10" />
        </div>
      </div>
    </div>
  );
}
