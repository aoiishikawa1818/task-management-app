INSERT INTO users (name, email, password_hash, role, created_at, updated_at)
VALUES
(
  'test user',
  'test@example.com',
  '$argon2id$v=19$m=65536,t=3,p=4$U7X/ps3lu9ouC3Cgxc4n8A$DIdsnFjUYA5HSnapgHUzP2Z0WbnDhHSTUMzBvk1XcAQ',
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