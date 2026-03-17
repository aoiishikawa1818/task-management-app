export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="mb-8 text-3xl font-bold">ログイン</h1>
      <div className="w-full max-w-sm space-y-4 rounded-lg bg-gray-800 p-8 shadow-lg">
        <input 
          type="email" 
          placeholder="メールアドレス" 
          className="w-full rounded bg-gray-700 p-2 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input 
          type="password" 
          placeholder="パスワード" 
          className="w-full rounded bg-gray-700 p-2 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="w-full rounded bg-blue-600 py-2 font-bold hover:bg-blue-500 transition-colors">
          ログイン
        </button>
      </div>
    </div>
  );
}