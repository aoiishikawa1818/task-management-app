## DB セットアップ手順

### 1. 環境変数ファイルを作成する

```bash
cp .env.example .env
```

### 2. Docker コンテナを起動する

```bash
docker compose up -d --build
```

※ back アプリ起動時に `init_db()` が実行され、
`users` / `tasks` テーブルは自動生成されます。

※ テーブル定義は `src/models`、DB 接続は `src/config/db.py` に実装されています。

### 3. seed を投入する

```bash
docker exec -i task-app-db psql -U app_user -d task_app < backend/sql/seed.sql
```

※ seed を実行することで、ログイン確認用ユーザーやサンプルタスクが登録されます。

### 4. データ確認

① DB に接続する

```bash
docker exec -it task-app-db psql -U app_user -d task_app
```

② 接続後、以下の SQL を実行する

```SQL
SELECT * FROM users;
SELECT * FROM tasks;
```

## ログイン確認用ユーザー

- email: test@example.com
- password: password

※ パスワードは Argon2 でハッシュ化して保存しています。
※ 上記ユーザーは `backend/sql/seed.sql` により登録されます。
