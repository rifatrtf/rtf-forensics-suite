-- Update users table to support admin and police station roles
-- This script adds the permanent admin user

-- Updated to match existing users schema (removed full_name and department columns)
-- Insert the permanent admin user
INSERT INTO users (username, password_hash, email, role, is_active)
VALUES (
  'rifat_admin',
  '$2a$10$rKvPVqXjzGH8J3LqXm1gduN4q5SkYIrjZvYcLVxQXNYnKQ1dHVbGC', -- bcrypt hash of 'admin123'
  'rifat_admin@police.gov.bd',
  'admin',
  true
) ON CONFLICT (username) DO UPDATE 
SET 
  password_hash = EXCLUDED.password_hash,
  role = 'admin',
  is_active = true;

-- Add index for faster police station lookups
CREATE INDEX IF NOT EXISTS idx_users_role_active ON users(role, is_active);
CREATE INDEX IF NOT EXISTS idx_users_username_role ON users(username, role);

-- Update permissions for users
COMMENT ON TABLE users IS 'System users including admin and police station users';
