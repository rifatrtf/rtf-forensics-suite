-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Audit logs table
CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    action VARCHAR(100) NOT NULL,
    details TEXT,
    ip_address VARCHAR(50),
    timestamp TIMESTAMP DEFAULT NOW()
);

-- CDR records table
CREATE TABLE IF NOT EXISTS cdr_records (
    id SERIAL PRIMARY KEY,
    case_id INTEGER,
    phone_number VARCHAR(20) NOT NULL,
    call_type VARCHAR(20),
    duration INTEGER,
    timestamp TIMESTAMP NOT NULL,
    imei VARCHAR(50),
    imsi VARCHAR(50),
    cell_id VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Tower dump records table
CREATE TABLE IF NOT EXISTS tower_dump_records (
    id SERIAL PRIMARY KEY,
    case_id INTEGER,
    tower_id VARCHAR(50) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    timestamp TIMESTAMP NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Cases table
CREATE TABLE IF NOT EXISTS cases (
    id SERIAL PRIMARY KEY,
    case_number VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'open',
    assigned_to INTEGER REFERENCES users(id),
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_cdr_records_phone ON cdr_records(phone_number);
CREATE INDEX IF NOT EXISTS idx_cdr_records_case ON cdr_records(case_id);
CREATE INDEX IF NOT EXISTS idx_tower_dump_phone ON tower_dump_records(phone_number);
CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(status);
