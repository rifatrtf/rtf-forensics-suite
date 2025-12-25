-- Insert default admin user
-- Username: admin
-- Password: admin123 (hashed with bcrypt)
INSERT INTO users (username, email, password_hash, role, is_active)
VALUES (
    'admin',
    'admin@police.gov.bd',
    '$2a$10$YourHashedPasswordHere',
    'admin',
    true
)
ON CONFLICT (username) DO NOTHING;

-- Insert sample analyst user
-- Username: analyst
-- Password: analyst123
INSERT INTO users (username, email, password_hash, role, is_active)
VALUES (
    'analyst',
    'analyst@police.gov.bd',
    '$2a$10$YourHashedPasswordHere',
    'analyst',
    true
)
ON CONFLICT (username) DO NOTHING;
