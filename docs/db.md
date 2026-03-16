# DB設計

## テーブル一覧
・users
・tasks

## users
### カラム
・id
・name
・email
・password_hash
・role
・created_at
・updated_at

### 説明
ユーザー情報を管理するテーブル。
email をログインIDとして使用する。
role で一般ユーザーと管理者を区別する。

### role
・user
・admin

---

## tasks
### カラム
・id
・title
・description
・status
・user_id
・created_at
・updated_at

### 説明
タスク情報を管理するテーブル。
user_id で users.id を参照し、タスクの作成者 / 所有者を表す。

### status
・todo
・doing
・done

---

## テーブル関連
・users 1 : n tasks

1人のユーザーが複数のタスクを持つことができる。