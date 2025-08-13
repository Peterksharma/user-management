-- Seed data for the user management system
-- Insert sample users
INSERT INTO users (id, first_name, last_name, email, phone, department, job_title, role, status, last_login, timezone) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'John', 'Smith', 'john.smith@company.com', '+1-555-0101', 'Engineering', 'Senior Software Engineer', 'Admin', 'Active', NOW() - INTERVAL '2 hours', 'America/New_York'),
    ('550e8400-e29b-41d4-a716-446655440002', 'Sarah', 'Johnson', 'sarah.johnson@company.com', '+1-555-0102', 'Marketing', 'Marketing Manager', 'User', 'Active', NOW() - INTERVAL '1 day', 'America/Los_Angeles'),
    ('550e8400-e29b-41d4-a716-446655440003', 'Michael', 'Brown', 'michael.brown@company.com', '+1-555-0103', 'Sales', 'Sales Director', 'User', 'Active', NOW() - INTERVAL '3 hours', 'America/Chicago'),
    ('550e8400-e29b-41d4-a716-446655440004', 'Emily', 'Davis', 'emily.davis@company.com', '+1-555-0104', 'HR', 'HR Specialist', 'User', 'Active', NOW() - INTERVAL '6 hours', 'America/Denver'),
    ('550e8400-e29b-41d4-a716-446655440005', 'David', 'Wilson', 'david.wilson@company.com', '+1-555-0105', 'Finance', 'Financial Analyst', 'User', 'Active', NOW() - INTERVAL '12 hours', 'America/New_York'),
    ('550e8400-e29b-41d4-a716-446655440006', 'Lisa', 'Anderson', 'lisa.anderson@company.com', '+1-555-0106', 'Engineering', 'Product Manager', 'Admin', 'Active', NOW() - INTERVAL '30 minutes', 'America/Los_Angeles'),
    ('550e8400-e29b-41d4-a716-446655440007', 'Robert', 'Taylor', 'robert.taylor@company.com', '+1-555-0107', 'IT', 'System Administrator', 'User', 'Active', NOW() - INTERVAL '4 hours', 'America/Chicago'),
    ('550e8400-e29b-41d4-a716-446655440008', 'Jennifer', 'Martinez', 'jennifer.martinez@company.com', '+1-555-0108', 'Customer Support', 'Support Team Lead', 'User', 'Active', NOW() - INTERVAL '2 hours', 'America/Denver'),
    ('550e8400-e29b-41d4-a716-446655440009', 'Christopher', 'Garcia', 'christopher.garcia@company.com', '+1-555-0109', 'Engineering', 'Frontend Developer', 'User', 'Active', NOW() - INTERVAL '1 hour', 'America/New_York'),
    ('550e8400-e29b-41d4-a716-446655440010', 'Amanda', 'Rodriguez', 'amanda.rodriguez@company.com', '+1-555-0110', 'Marketing', 'Content Strategist', 'User', 'Active', NOW() - INTERVAL '8 hours', 'America/Los_Angeles');

-- Insert sample services
INSERT INTO services (id, name, category, description, cost, billing_cycle, status, license_type) VALUES
    ('660e8400-e29b-41d4-a716-446655440001', 'Microsoft 365 Business', 'Productivity', 'Office applications, email, and cloud storage for business use', 12.50, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440002', 'Slack Pro', 'Communication', 'Team collaboration and messaging platform', 7.25, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440003', 'Adobe Creative Cloud', 'Design', 'Professional design and creative software suite', 52.99, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440004', 'Zoom Pro', 'Communication', 'Video conferencing and webinar platform', 14.99, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440005', 'GitHub Team', 'Development', 'Code repository and collaboration platform', 4.00, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440006', 'Figma Professional', 'Design', 'Collaborative design and prototyping tool', 12.00, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440007', 'Notion Business', 'Productivity', 'All-in-one workspace for notes and collaboration', 8.00, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440008', 'Asana Premium', 'Project Management', 'Project and task management platform', 10.99, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440009', 'HubSpot Marketing', 'Marketing', 'Marketing automation and CRM platform', 45.00, 'Monthly', 'Active', 'Per User'),
    ('660e8400-e29b-41d4-a716-446655440010', 'QuickBooks Online', 'Finance', 'Cloud-based accounting and bookkeeping software', 25.00, 'Monthly', 'Active', 'Per User');

-- Insert sample user_services relationships
INSERT INTO user_services (id, user_id, service_id, assigned_date, renewal_date, status, notes) VALUES
    ('770e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '6 months', NOW() + INTERVAL '6 months', 'Active', 'Standard business license'),
    ('770e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440002', NOW() - INTERVAL '3 months', NOW() + INTERVAL '9 months', 'Active', 'Team collaboration tool'),
    ('770e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440005', NOW() - INTERVAL '1 year', NOW() + INTERVAL '11 months', 'Active', 'Development workflow'),
    ('770e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '4 months', NOW() + INTERVAL '8 months', 'Active', 'Marketing team access'),
    ('770e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440009', NOW() - INTERVAL '2 months', NOW() + INTERVAL '10 months', 'Active', 'Marketing automation'),
    ('770e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '5 months', NOW() + INTERVAL '7 months', 'Active', 'Sales team access'),
    ('770e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440004', NOW() - INTERVAL '1 month', NOW() + INTERVAL '11 months', 'Active', 'Client meetings'),
    ('770e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '3 months', NOW() + INTERVAL '9 months', 'Active', 'HR operations'),
    ('770e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '4 months', NOW() + INTERVAL '8 months', 'Active', 'Financial reporting'),
    ('770e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440010', NOW() - INTERVAL '2 months', NOW() + INTERVAL '10 months', 'Active', 'Accounting software'),
    ('770e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '6 months', NOW() + INTERVAL '6 months', 'Active', 'Product management'),
    ('770e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440008', NOW() - INTERVAL '3 months', NOW() + INTERVAL '9 months', 'Active', 'Project tracking'),
    ('770e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440007', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '5 months', NOW() + INTERVAL '7 months', 'Active', 'IT administration'),
    ('770e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440007', '660e8400-e29b-41d4-a716-446655440005', NOW() - INTERVAL '2 months', NOW() + INTERVAL '10 months', 'Active', 'Code management'),
    ('770e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440008', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '4 months', NOW() + INTERVAL '8 months', 'Active', 'Support operations'),
    ('770e8400-e29b-41d4-a716-446655440016', '550e8400-e29b-41d4-a716-446655440009', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '3 months', NOW() + INTERVAL '9 months', 'Active', 'Development work'),
    ('770e8400-e29b-41d4-a716-446655440017', '550e8400-e29b-41d4-a716-446655440009', '660e8400-e29b-41d4-a716-446655440005', NOW() - INTERVAL '1 month', NOW() + INTERVAL '11 months', 'Active', 'Version control'),
    ('770e8400-e29b-41d4-a716-446655440018', '550e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '5 months', NOW() + INTERVAL '7 months', 'Active', 'Content creation'),
    ('770e8400-e29b-41d4-a716-446655440019', '550e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440003', NOW() - INTERVAL '2 months', NOW() + INTERVAL '10 months', 'Active', 'Design work'),
    ('770e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440006', NOW() - INTERVAL '1 month', NOW() + INTERVAL '11 months', 'Active', 'UI/UX design');

-- Insert sample alerts
INSERT INTO alerts (id, type, title, message, read, priority, created_at, updated_at, user_service_id) VALUES
    ('880e8400-e29b-41d4-a716-446655440001', 'info', 'Service Renewal Reminder', 'Your Microsoft 365 Business license will expire in 30 days. Please review your subscription.', false, 'Medium', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days', '770e8400-e29b-41d4-a716-446655440001'),
    ('880e8400-e29b-41d4-a716-446655440002', 'warning', 'License Limit Approaching', 'You are approaching the user limit for Adobe Creative Cloud. Consider upgrading your plan.', false, 'High', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day', '770e8400-e29b-41d4-a716-446655440019'),
    ('880e8400-e29b-41d4-a716-446655440003', 'success', 'Service Activated', 'Slack Pro has been successfully activated for your team. Welcome aboard!', true, 'Low', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days', '770e8400-e29b-41d4-a716-446655440002'),
    ('880e8400-e29b-41d4-a716-446655440004', 'error', 'Payment Failed', 'Payment for GitHub Team subscription has failed. Please update your payment method.', false, 'Critical', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '6 hours', '770e8400-e29b-41d4-a716-446655440003'),
    ('880e8400-e29b-41d4-a716-446655440005', 'info', 'New Feature Available', 'Figma Professional now includes advanced prototyping features. Check out the latest updates!', false, 'Low', NOW() - INTERVAL '12 hours', NOW() - INTERVAL '12 hours', '770e8400-e29b-41d4-a716-446655440020'),
    ('880e8400-e29b-41d4-a716-446655440006', 'warning', 'Service Maintenance', 'Scheduled maintenance for Zoom Pro on Sunday 2-4 AM EST. Service may be temporarily unavailable.', false, 'Medium', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day', '770e8400-e29b-41d4-a716-446655440007'),
    ('880e8400-e29b-41d4-a716-446655440007', 'success', 'Backup Completed', 'Your Notion Business workspace backup has been completed successfully.', true, 'Low', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days', '770e8400-e29b-41d4-a716-446655440017'),
    ('880e8400-e29b-41d4-a716-446655440008', 'info', 'Usage Report', 'Monthly usage report for Asana Premium is now available. Your team used 85% of available features.', false, 'Medium', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days', '770e8400-e29b-41d4-a716-446655440012'),
    ('880e8400-e29b-41d4-a716-446655440009', 'warning', 'Storage Limit', 'You are approaching the storage limit for HubSpot Marketing. Consider archiving old data.', false, 'High', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days', '770e8400-e29b-41d4-a716-446655440005'),
    ('880e8400-e29b-41d4-a716-446655440010', 'error', 'Sync Error', 'QuickBooks Online sync has failed. Please check your internet connection and try again.', false, 'Critical', NOW() - INTERVAL '8 hours', NOW() - INTERVAL '8 hours', '770e8400-e29b-41d4-a716-446655440010');
