'use client';

export default function LoginPage() {
  // 本来は useState で管理しますが、今は枠だけ用意
  const error: string | null = null;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="mb-8 text-3xl font-bold">ログイン</h1>
      <div className="w-full max-w-sm space-y-4 rounded-lg bg-gray-800 p-8 shadow-lg">
        
        <form className="space-y-6"></form>
        <div>
        <input 
          type="email" 
          placeholder="メールアドレス" 
          className="w-full rounded bg-gray-700 p-2 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        </div>
        <div>

        
        <input 
          type="password" 
          placeholder="パスワード" 
          className="w-full rounded bg-gray-700 p-2 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        </div>

        {/* 1-1-5: エラー表示用の領域（今は error が null なので何も見えません） */}
          {error && (
            <div className="p-3 bg-red-900/50 border border-red-500 text-red-200 text-sm rounded-lg animate-pulse">
              {error}
            </div>
          )}

        <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all"
          ></button>
        {/* // ボタンの上にこれを追加しておくだけでOK */}
<p className="text-red-500 text-sm">※エラーメッセージがここに表示されます</p>
        <button className="w-full rounded bg-blue-600 py-2 font-bold hover:bg-blue-500 transition-colors">
          ログイン
        </button>
      </div>
    </div>
  );
}