# API一覧

## 認証系
・POST /login
・POST /logout
・GET /me

## タスク系
・GET /tasks
・POST /tasks
・PUT /tasks/{task_id}
・DELETE /tasks/{task_id}

## 共通仕様
・データ形式は JSON
・認証が必要なAPIでは未ログイン時に 401 を返す
・権限不足時は 403 を返す
・対象データが存在しない場合は 404 を返す

## バリデーション
・title は必須
・status は todo / doing / done のいずれか

## 認可
・一般ユーザーは自分のタスクのみ更新 / 削除可能
・管理者は全タスク確認可能