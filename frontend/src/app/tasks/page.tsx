'use client';

export default function TaskListPage() {
  // まだデータがない「空状態」を想定した表示も含めています
  const tasks: any[] = [];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      {/* ヘッダー領域（見出しとログアウト） */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold mb-6">タスク一覧</h1>
      <button className="text-sm bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition-colors">
          ログアウト
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* アクション領域（新規作成ボタン） */}
        <div className="flex justify-end mb-6">
          <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors">
            + 新規タスク
          </button>
        </div>

        {/* 一覧表示領域の枠（見出し行） */}
        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-700 bg-gray-750 font-bold text-gray-300">
            <div className="col-span-6">タスク名</div>
            <div className="col-span-3 text-center">ステータス</div>
            <div className="col-span-3 text-right">期限</div>
          </div>

          {/* 一覧の中身（空状態の表示） */}
          {tasks.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              タスクがありません。新しいタスクを追加してみましょう！
            </div>
          ) : (
            <div>

              {/* ここに将来的にタスクをループで表示します */}
            

      <div className="border border-gray-700 rounded-lg p-4">
        <p>ここにAPIで取得したデータが並ぶ予定です。</p>
         </div>
        </div>
        )}
      </div>
    </div>
  </div>
 );
}
