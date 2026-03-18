'use client';

import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types/task';

interface TaskFormProps {
  initialData?: Task; // 編集の場合は既存データが入る
  onSubmit: (data: CreateTaskRequest | UpdateTaskRequest) => void;
  onCancel: () => void;
}

export const TaskForm = ({ initialData, onSubmit, onCancel }: TaskFormProps) => {
  return (
    <form 
    className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm space-y-4"
    onSubmit={(e) => {
        e.preventDefault(); // 画面リロードを防ぐ
        const formData = new FormData(e.currentTarget);
        // フォームの内容をオブジェクトにまとめる
        const data = {
          title: formData.get('title') as string,
          content: formData.get('content') as string,
          status: formData.get('status') as 'TODO' | 'DOING' | 'DONE',
        };
        onSubmit(data); // 親コンポーネントにデータを渡す
      }}
        >

      {/* Title 入力欄: name ="title"を追加　*/}
      <div>
        <label className="block text-sm font-medium mb-1">タイトル</label>
        <input
          name="title"
          type="text"
          placeholder="タスクのタイトルを入力"
          defaultValue={initialData?.title}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          required
        />
      </div>

      {/* Description 入力欄: name="content" を追加 */}
      <div>
        <label className="block text-sm font-medium mb-1">説明</label>
        <textarea
          name="content"
          placeholder="タスクの詳細（任意）"
          defaultValue={initialData?.content}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          rows={3}
        />
      </div>

      {/* Status 選択欄: name="status" を追加 */}
      <div>
        <label className="block text-sm font-medium mb-1">ステータス</label>
        <select
          name="status"
          defaultValue={initialData?.status || 'TODO'}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        >
          <option value="TODO">TODO</option>
          <option value="DOING">進行中</option>
          <option value="DONE">完了</option>
        </select>
      </div>

      {/*ボタン類 保存 / キャンセル導線  */}
      <div className="flex justify-end space-x-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
        >
          キャンセル
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 shadow-md"
        >
          {initialData ? '更新する' : '保存する'}
        </button>
      </div>
    </form>
  );
};