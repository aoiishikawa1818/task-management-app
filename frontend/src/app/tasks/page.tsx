'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TaskListPage() {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: 実際のログアウト処理（Cookie破棄やセッションクリア）をここに実装する
    console.log('Logging out...');
    
    // 仮の遷移先としてトップページ（またはログイン画面予定のURL）へ
    router.push('/'); 
  };
  
  return (
    <div className="min-h-screen bg-gray-950 p-8 text-white">
      {/*  ヘッダーエリア（タイトルとログアウトボタンの配置） */}
      <div className="mx-auto mb-8 flex max-w-4xl items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">タスク一覧</h1>
        
        {/* ログアウトボタン */}
        <button 
          className="flex items-center gap-2 rounded-md border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-300 transition-colors hover:bg-gray-700 hover:text-white"
          onClick={handleLogout}
        >
          <svg 
            className="h-4 w-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          ログアウト
        </button>
      </div>

      <div className="mx-auto max-w-4xl">
        {/* 新規作成ボタン */}
        <div className="mb-6 flex justify-end">
         <Link 
           href="/tasks/new"
           className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-bold text-white shadow-lg transition-all hover:bg-blue-500 active:scale-95"
         >
           <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
           </svg>
           <span>新規タスク</span>
          </Link>
        </div>

        {/* 一覧表示領域の枠 */}
        <main className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-xl">
          {/* 見出し行 */}
          <div className="grid grid-cols-12 gap-4 border-b border-gray-800 bg-black/20 p-4 text-xs font-bold uppercase tracking-wider text-gray-500">
            <div className="col-span-3">タスク名</div>
            <div className="col-span-6">説明</div>
            <div className="col-span-3 text-center">ステータス</div>
          </div>
          
          {/*  リスト表示エリア（中身） */}
           <div className="flex min-h-[400px] flex-col items-center justify-center bg-gray-900/30 p-12 text-center rounded-b-xl">
           {/* タスクがない時だけこれを出す */}
           <div className="space-y-4"></div>
            <div className="space-y-2">
           <p className="text-gray-400 font-medium">タスクがありません</p>
           <p className="text-xs text-gray-500">新しいタスクを追加してみましょう！</p>
           </div>
          </div>
        </main>
      </div>
    </div>
  );
}