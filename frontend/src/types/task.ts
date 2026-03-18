/**
 * タスクの基本型
 * 一覧表示や詳細表示で使用します。
 */
export interface Task {
  id: number;
  title: string;           // タスク名
  content?: string;        // 詳細内容（任意）
  status: 'TODO' | 'DOING' | 'DONE'; // 進行状況
  dueDate?: string;        // 期限日 (YYYY-MM-DD 等)
  createdAt: string;       // 作成日時
  updatedAt: string;       // 更新日時
}

/**
 * タスク作成リクエスト
 * 新規作成時にフロントから送るデータ。
 */
export interface CreateTaskRequest {
  title: string;
  content?: string;
  status?: 'TODO' | 'DOING' | 'DONE'; // デフォルト値をTODOにするなら任意でOK
  dueDate?: string;
}

/**
 * タスク更新リクエスト
 * 既存タスクの変更時に送るデータ。
 * Partial を使うことで、変更したい項目だけを送れるようにします。
 */
export type UpdateTaskRequest = Partial<CreateTaskRequest>;

// ステータスの大文字化: 一般的なタスク管理のバックエンド設計に合わせて 
// TODO, DOING, DONE と大文字にしていますが、もし小文字が良ければ適宜調整してください。

// content か description か
// : どちらでも良いですが、タスク管理では「内容」として content を使うことも多いです。

// UpdateTaskRequest: Partial を使うことで、「完了チェックを入れたとき（statusのみ更新）」や
// 「タイトルを書き換えたとき（titleのみ更新）」など、柔軟なリクエストに対応できます。