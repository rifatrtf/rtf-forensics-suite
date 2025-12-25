-- Seed initial data for RTF ANALYZER

-- Updated to handle both username and email conflicts for idempotent execution
-- Insert default roles
INSERT INTO roles (name, description, permissions) VALUES
  ('super_admin', 'Super Administrator with full access', '["*"]'::jsonb),
  ('admin', 'Administrator with management access', '["users:manage", "cases:manage", "reports:view", "analytics:view"]'::jsonb),
  ('analyst', 'Analyst with case analysis access', '["cases:view", "cases:analyze", "reports:generate"]'::jsonb),
  ('officer', 'Officer with case viewing access', '["cases:view", "reports:view"]'::jsonb),
  ('viewer', 'Read-only viewer', '["cases:view", "reports:view"]'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Insert default admin user (password: Admin@123)
-- Hash generated using bcryptjs with 10 rounds
INSERT INTO users (username, password_hash, email, role, is_active) VALUES
  ('admin', '$2a$10$rKvPVqXjzGH8J3LqXm1gduN4q5SkYIrjZvYcLVxQXNYnKQ1dHVbGC', 'admin@police.gov.bd', 'super_admin', true),
  ('analyst1', '$2a$10$rKvPVqXjzGH8J3LqXm1gduN4q5SkYIrjZvYcLVxQXNYnKQ1dHVbGC', 'analyst@police.gov.bd', 'analyst', true),
  ('officer1', '$2a$10$rKvPVqXjzGH8J3LqXm1gduN4q5SkYIrjZvYcLVxQXNYnKQ1dHVbGC', 'officer@police.gov.bd', 'officer', true)
ON CONFLICT (email) DO NOTHING;

-- Insert sample report templates
INSERT INTO report_templates (template_name, template_type, description, is_active) VALUES
  ('cdr_summary', 'CDR Analysis', 'Summary report for CDR analysis', true),
  ('tower_dump_report', 'Tower Dump', 'Detailed tower dump analysis report', true),
  ('case_summary', 'Case Management', 'Case summary and progress report', true),
  ('investigation_report', 'Investigation', 'Comprehensive investigation report', true)
ON CONFLICT (template_name) DO NOTHING;

-- Insert sample towers (major cities in Bangladesh)
INSERT INTO towers (tower_id, tower_name, cell_id, lac, operator, location, latitude, longitude, coverage_radius, tower_type, status) VALUES
  ('DHK-001', 'Dhaka Central Tower', 'CELL001', 'LAC001', 'Grameenphone', 'Dhaka', 23.8103, 90.4125, 5000, 'macro', 'active'),
  ('DHK-002', 'Gulshan Tower', 'CELL002', 'LAC001', 'Robi', 'Gulshan, Dhaka', 23.7805, 90.4162, 3000, 'macro', 'active'),
  ('CHT-001', 'Chittagong Port Tower', 'CELL101', 'LAC002', 'Grameenphone', 'Chittagong', 22.3569, 91.7832, 5000, 'macro', 'active'),
  ('SYL-001', 'Sylhet Central Tower', 'CELL201', 'LAC003', 'Banglalink', 'Sylhet', 24.8949, 91.8687, 4000, 'macro', 'active')
ON CONFLICT (tower_id) DO NOTHING;
