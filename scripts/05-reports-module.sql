-- Module 5: Reports & Analytics

-- Generated reports
CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  report_type VARCHAR(100) NOT NULL,
  report_title VARCHAR(500) NOT NULL,
  report_format VARCHAR(50) DEFAULT 'pdf',
  report_data JSONB DEFAULT '{}'::jsonb,
  file_path TEXT,
  status VARCHAR(50) DEFAULT 'generated',
  generated_by INTEGER REFERENCES users(id),
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  parameters JSONB DEFAULT '{}'::jsonb
);

-- Report templates
CREATE TABLE IF NOT EXISTS report_templates (
  id SERIAL PRIMARY KEY,
  template_name VARCHAR(255) UNIQUE NOT NULL,
  template_type VARCHAR(100),
  description TEXT,
  template_content JSONB,
  is_active BOOLEAN DEFAULT true,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics snapshots
CREATE TABLE IF NOT EXISTS analytics_snapshots (
  id SERIAL PRIMARY KEY,
  snapshot_date DATE NOT NULL,
  metric_type VARCHAR(100) NOT NULL,
  metric_data JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(snapshot_date, metric_type)
);

CREATE INDEX IF NOT EXISTS idx_reports_case_id ON reports(case_id);
CREATE INDEX IF NOT EXISTS idx_reports_type ON reports(report_type);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON analytics_snapshots(snapshot_date);
