'use client';

export default function LoginPage() {
  const error: string | null = null;

  // 送信ボタンが押された時の処理（今はまだ何もしませんが、枠だけ！）
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ページがリロードされるのを防ぎます
    console.log("ログインボタンが押されました！");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="mb-8 text-3xl font-bold">ログイン</h1>
      <div className="w-full max-w-sm rounded-lg bg-gray-800 p-8 shadow-lg">
        
        {/* 全体を form で包む。onSubmit をつけるのが一般的 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-4">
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
          </div>

          {/* エラー表示 */}
          {error && (
            <div className="p-3 bg-red-900/20 border border-red-900/50 text-red-400 text-xs rounded-lg">
              {/* TODO: ユーザー向けにはもっと優しい文言にするか、
                バリデーションエラーとして各入力欄の下に出すか検討 
              */}
             <span className="font-bold mr-1">⚠️ Error:</span> {error}
             </div>
            )}

          {/* ボタンエリア */}
          <div className="space-y-2">
            {/* <p className="text-red-500 text-sm text-center">※エラーメッセージがここに表示されます</p> */}
            <button 
              type="submit" 
              className="w-full rounded bg-blue-600 py-3 font-bold hover:bg-blue-500 transition-all active:scale-95 shadow-lg"
            >
              ログイン
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}