-- Module 3: CDR (Call Detail Records) Analysis

-- Updated column names to match existing schema (phone_number instead of caller_number/receiver_number)
-- CDR records - using existing simplified schema
CREATE TABLE IF NOT EXISTS cdr_records (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  phone_number VARCHAR(50) NOT NULL,
  call_type VARCHAR(50) NOT NULL,
  duration INTEGER,
  timestamp TIMESTAMP NOT NULL,
  imei VARCHAR(50),
  imsi VARCHAR(50),
  cell_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CDR analysis results
CREATE TABLE IF NOT EXISTS cdr_analysis (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  analysis_type VARCHAR(100) NOT NULL,
  target_number VARCHAR(50),
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  total_calls INTEGER DEFAULT 0,
  unique_contacts INTEGER DEFAULT 0,
  analysis_results JSONB DEFAULT '{}'::jsonb,
  status VARCHAR(50) DEFAULT 'pending',
  analyzed_by INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- Suspect numbers tracking
CREATE TABLE IF NOT EXISTS suspect_numbers (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  phone_number VARCHAR(50) NOT NULL,
  owner_name VARCHAR(255),
  address TEXT,
  id_type VARCHAR(100),
  id_number VARCHAR(100),
  operator VARCHAR(100),
  status VARCHAR(50) DEFAULT 'active',
  risk_level VARCHAR(50),
  notes TEXT,
  added_by INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(case_id, phone_number)
);

CREATE INDEX IF NOT EXISTS idx_cdr_case_id ON cdr_records(case_id);
CREATE INDEX IF NOT EXISTS idx_cdr_phone ON cdr_records(phone_number);
CREATE INDEX IF NOT EXISTS idx_cdr_timestamp ON cdr_records(timestamp);
CREATE INDEX IF NOT EXISTS idx_cdr_cell_id ON cdr_records(cell_id);
CREATE INDEX IF NOT EXISTS idx_suspect_numbers_phone ON suspect_numbers(phone_number);
