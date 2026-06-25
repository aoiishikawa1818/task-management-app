# Task Management App

Next.js・FastAPI・PostgreSQLで構築した、認証・認可付きのタスク管理アプリです。

ログイン後にタスクの一覧表示・作成・編集・削除ができ、一般ユーザーと管理者の権限に応じて表示や操作を制御します。

## アプリ概要

チーム内で、誰がどのタスクを担当しているかを把握しやすくするためのWebアプリケーションです。

タスク管理に必要な機能をシンプルにまとめながら、認証・認可、CRUD、API連携、データベース、Dockerを用いた開発環境まで一通り実装しています。

## 主な機能

- メールアドレスとパスワードによるログイン
- ログアウト
- ログイン状態の保持
- タスク一覧の表示
- タスクの作成
- タスクの編集
- タスクの削除
- タスクステータスの管理
- 一般ユーザーと管理者の権限制御
- 未認証時のアクセス制御

## 認証・セキュリティ

- Cookieを利用したセッション認証
- パスワードをArgon2でハッシュ化して保存
- 未認証ユーザーによる保護対象APIへのアクセス制御
- 一般ユーザーと管理者の権限に応じた操作制御
- API側での認証・認可チェック
- SQLModelを利用し、SQL文字列の直接連結を回避

## 使用技術

### フロントエンド

- Next.js
- React
- TypeScript

### バックエンド

- Python
- FastAPI
- SQLModel
- pwdlib
- Argon2

### データベース

- PostgreSQL

### 開発環境

- Docker
- Docker Compose
- Git
- GitHub

## ディレクトリ構成

```text
.
├── backend/          # FastAPIによるAPI・認証・DB処理
├── frontend/         # Next.jsによる画面・API通信
├── docs/             # API、DB、画面、テスト関連資料
├── infra/            # インフラ関連ファイル
└── docker-compose.yml
```

## 起動方法

### 1. リポジトリをクローンする

```bash
git clone https://github.com/aoiishikawa1818/task-management-app.git
cd task-management-app
```

### 2. Docker Desktopを起動する

Dockerが起動していることを確認します。

```bash
docker info
```

### 3. コンテナを起動する

```bash
docker compose up --build -d
```

### 4. コンテナの状態を確認する

```bash
docker compose ps
```

以下のコンテナが起動していれば準備完了です。

- `task-app-front`
- `task-app-back`
- `task-app-db`

### 5. アプリへアクセスする

- フロントエンド：<http://localhost:3000>
- バックエンド：<http://localhost:8000>
- Swagger UI：<http://localhost:8000/docs>

### 6. コンテナを停止する

```bash
docker compose stop
```

コンテナとDBデータを削除する場合は、以下を実行します。

```bash
docker compose down -v
```

## テスト用アカウント

- メールアドレス：`test@example.com`
- パスワード：`password`
- 権限：`admin`

パスワードはDB上では平文ではなく、Argon2でハッシュ化して保存しています。

## 確認用URL

- ログイン画面：<http://localhost:3000/login>
- タスク一覧画面：<http://localhost:3000/tasks>
- タスク作成画面：<http://localhost:3000/tasks/new>
- Swagger UI：<http://localhost:8000/docs>

## 主なAPI

### 認証

- `POST /login`
- `POST /logout`
- `GET /me`

### タスク

- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/{id}`
- `DELETE /tasks/{id}`

## 権限仕様

### 一般ユーザー

- タスク一覧を閲覧できる
- 自分が作成したタスクを編集・削除できる
- 他のユーザーが作成したタスクは編集・削除できない

### 管理者

- すべてのタスクを閲覧できる

## データ構成

### users

- `id`
- `name`
- `email`
- `password_hash`
- `role`
- `created_at`
- `updated_at`

### tasks

- `id`
- `title`
- `description`
- `status`
- `user_id`
- `created_at`
- `updated_at`

### role

- `user`
- `admin`

### status

- `todo`
- `doing`
- `done`

## 入力バリデーション

- タイトルは必須
- 空文字のタイトルは保存不可
- ステータスは `todo`・`doing`・`done` のいずれかのみ
- 不正な入力時はエラーレスポンスを返す

## 動作確認済み項目

- Docker Composeによるフロントエンド・バックエンド・DBの起動
- PostgreSQLとの接続
- ヘルスチェックAPIの正常応答
- 正しい認証情報でのログイン
- 誤った認証情報に対する `401 Unauthorized`
- ログイン後のユーザー情報取得
- Argon2によるパスワードハッシュ照合

## 関連ドキュメント

- API一覧：`docs/api.md`
- DB設計：`docs/db.md`
- 画面設計：`docs/screens.md`
- テストシナリオ：`docs/test-scenarios.md`

## 今後の改善予定

- 自動テストの追加
- UI・レスポンシブ対応の改善
- エラーメッセージの改善
- 管理者向け機能の拡張
- 本番環境へのデプロイ対応
