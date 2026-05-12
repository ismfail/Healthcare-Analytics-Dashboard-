CREATE TABLE facilities (
  facility_id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state CHAR(2) NOT NULL,
  program VARCHAR(40) NOT NULL,
  bed_count INT NOT NULL
);

CREATE TABLE monthly_operations (
  metric_id BIGINT IDENTITY(1,1) PRIMARY KEY,
  facility_id VARCHAR(64) NOT NULL,
  month_start DATE NOT NULL,
  admissions INT NOT NULL,
  census INT NOT NULL,
  bed_count INT NOT NULL,
  discharges INT NOT NULL,
  net_revenue DECIMAL(12, 2) NOT NULL,
  denied_claims INT NOT NULL,
  billing_lag_days DECIMAL(5, 2) NOT NULL,
  auth_pending INT NOT NULL,
  CONSTRAINT fk_monthly_facility FOREIGN KEY (facility_id) REFERENCES facilities(facility_id)
);

CREATE TABLE claims (
  claim_id VARCHAR(64) PRIMARY KEY,
  patient_id VARCHAR(64) NOT NULL,
  facility_id VARCHAR(64) NOT NULL,
  payer VARCHAR(40) NOT NULL,
  status VARCHAR(40) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  days_in_ar INT NOT NULL,
  denial_reason VARCHAR(240) NOT NULL,
  submitted_at DATE NOT NULL,
  CONSTRAINT fk_claim_facility FOREIGN KEY (facility_id) REFERENCES facilities(facility_id)
);
