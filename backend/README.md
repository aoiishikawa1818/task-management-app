## DB セットアップ手順

### 1. 環境変数ファイルを作成する

```bash
cp .env.example .env
```

### 2. Docker コンテナを起動する

```bash
docker compose up -d --build
```

### 3. seed を投入する

```bash
docker exec -i task-app-db psql -U app_user -d task_app < backend/sql/seed.sql
```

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
