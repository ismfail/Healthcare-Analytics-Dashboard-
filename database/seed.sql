INSERT INTO facilities (facility_id, name, city, state, program, bed_count) VALUES
  ('ridgeview', 'Ridgeview Detox Center', 'Columbus', 'OH', 'Detox', 96),
  ('cedar-house', 'Cedar House Residential', 'Dayton', 'OH', 'Residential', 82),
  ('lakeside', 'Lakeside Recovery IOP', 'Cleveland', 'OH', 'IOP', 64),
  ('northstar', 'Northstar MAT Clinic', 'Akron', 'OH', 'MAT', 54);

INSERT INTO monthly_operations (facility_id, month_start, admissions, census, bed_count, discharges, net_revenue, denied_claims, billing_lag_days, auth_pending) VALUES
  ('ridgeview', '2026-04-01', 34, 75, 96, 45, 735000, 27, 16.9, 16),
  ('cedar-house', '2026-04-01', 28, 62, 82, 40, 542000, 29, 19.4, 17),
  ('lakeside', '2026-04-01', 56, 51, 64, 54, 463000, 14, 10.1, 6),
  ('northstar', '2026-04-01', 45, 47, 54, 41, 406000, 11, 8.8, 5);
