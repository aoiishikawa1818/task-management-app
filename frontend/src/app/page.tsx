import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-6">
      <h1 className="text-3xl font-bold">タスク管理アプリ</h1>

      <p className="text-zinc-600">
        ログインしてタスクを管理しましょう
      </p>

      <Link
        href="/login"
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        ログインへ
      </Link>
    </main>
  );
}