INSERT INTO users (name, email, password_hash, role, created_at, updated_at)
VALUES
(
  'test user',
  'test@example.com',
  'hashed_password',
  'admin',
  NOW(),
  NOW()
);

INSERT INTO tasks (title, description, status, user_id, created_at, updated_at)
VALUES
(
  'サンプルタスク',
  '初期表示確認用のタスクです',
  'todo',
  1,
  NOW(),
  NOW()
);