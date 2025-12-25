-- Module 4: Tower Dump Analysis

-- Tower information
CREATE TABLE IF NOT EXISTS towers (
  id SERIAL PRIMARY KEY,
  tower_id VARCHAR(100) UNIQUE NOT NULL,
  tower_name VARCHAR(255),
  cell_id VARCHAR(100),
  lac VARCHAR(100),
  operator VARCHAR(100),
  location VARCHAR(255),
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  coverage_radius INTEGER,
  tower_type VARCHAR(50),
  status VARCHAR(50) DEFAULT 'active',
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tower dump records
CREATE TABLE IF NOT EXISTS tower_dump_records (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  tower_id INTEGER REFERENCES towers(id),
  phone_number VARCHAR(50) NOT NULL,
  imei_number VARCHAR(50),
  imsi_number VARCHAR(50),
  activity_type VARCHAR(50),
  timestamp TIMESTAMP NOT NULL,
  duration INTEGER,
  operator VARCHAR(100),
  signal_strength INTEGER,
  metadata JSONB DEFAULT '{}'::jsonb,
  uploaded_by INTEGER REFERENCES users(id),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tower dump analysis
CREATE TABLE IF NOT EXISTS tower_dump_analysis (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  tower_id INTEGER REFERENCES towers(id),
  analysis_type VARCHAR(100),
  start_time TIMESTAMP,
  end_time TIMESTAMP,
  total_records INTEGER DEFAULT 0,
  unique_numbers INTEGER DEFAULT 0,
  analysis_results JSONB DEFAULT '{}'::jsonb,
  status VARCHAR(50) DEFAULT 'pending',
  analyzed_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tower_dump_case_id ON tower_dump_records(case_id);
CREATE INDEX IF NOT EXISTS idx_tower_dump_tower_id ON tower_dump_records(tower_id);
CREATE INDEX IF NOT EXISTS idx_tower_dump_phone ON tower_dump_records(phone_number);
CREATE INDEX IF NOT EXISTS idx_tower_dump_timestamp ON tower_dump_records(timestamp);
CREATE INDEX IF NOT EXISTS idx_towers_location ON towers(latitude, longitude);
