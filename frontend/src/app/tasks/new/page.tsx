'use client';

import Link from 'next/link';

export default function NewTaskPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* ヘッダー・戻る導線 */}
         <div className="mb-6">
          <Link 
            href="/tasks" 
            className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline transition-all"
           >
            {/* 戻るアイコン（SVG） */}
            
            {/* <svg 
            className="w-4 h-4 mr-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
           </svg> */}
           タスク一覧へ戻る
           </Link>
           </div>

        {/* メインフォーム */}
        <form className="space-y-6 bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
          
          {/* タイトル入力欄 */}
          <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
          タイトル <span className="text-red-500 text-xs">（必須）</span>
          </label>
          <input
          type="text"
          id="title"
          name="title"
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white"
          placeholder="例：タスク一覧画面のバグ修正"
          required
        />
       </div>

          {/* ステータス選択 */}
          <div className="mt-6">
            <label htmlFor="status" className="block text-sm font-medium mb-2">
              ステータス
            </label>
            <div className="relative">
              <select
                id="status"
                name="status"
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white appearance-none cursor-pointer"
                defaultValue="todo"
               >
                <option value="todo">未着手 (Todo)</option>
                <option value="in_progress">進行中 (In Progress)</option>
                <option value="done">完了 (Done)</option>
               </select>
               {/* セレクトボックスの矢印アイコン（任意ですが、あるとUIが分かりやすくなります） */}
               <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                 <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                   <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
             </div>
            </div>

          {/* 説明入力 */}
          <div className="mt-6">
            <label htmlFor="description" className="block text-sm font-medium mb-2">
               説明
            </label>
            <textarea
              id="description"
              name="description"
              rows={5} // 複数行入力を想定した高さ
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder-gray-400"
              placeholder="タスクの具体的な内容や、完了条件などを記入してください"
             />
           </div>

          {/* エラー表示枠（初期は非表示） */}
          {/* <div className="bg-red-900/20 border border-red-500 text-red-400 p-3 rounded-md text-sm">
            タイトルは必須項目です。
          </div> */}

          {/* : エラー表示枠 */}
          <div className="min-h-[2.5rem] mt-4">
          {/* 将来的に [error] などの状態がある場合に表示する想定。
            現時点では「空の状態でも高さを確保（min-h）」して、
            表示された瞬間にボタンが下にズレるのを防ぎます。
           */}
          {/* テスト表示用（確認後は非表示にするか条件分岐にする） */}
          <div className="hidden bg-red-900/30 border border-red-500/50 text-red-400 px-4 py-2 rounded text-sm items-center transition-opacity duration-300">
          <svg className="w-4 h-4 mr-2 inline" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>入力内容を確認してください。</span>
        </div>
       </div>

          {/* 保存ボタン */}
          <div className="mt-10 pt-4 border-t border-gray-700">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-md transition duration-200 shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-800"
             >
              タスクを保存する
            </button>
           </div>
        </form>
      </div>
    </div>
  );
}