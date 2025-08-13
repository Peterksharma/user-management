-- Enable Row Level Security for real-time subscriptions
-- This is required for real-time to work properly

-- Enable RLS on alerts table
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all authenticated users to view alerts
-- This is needed for real-time subscriptions to work
CREATE POLICY "Allow authenticated users to view alerts for real-time" ON alerts
    FOR SELECT USING (true);

-- Create a policy that allows authenticated users to insert alerts
CREATE POLICY "Allow authenticated users to create alerts" ON alerts
    FOR INSERT WITH CHECK (true);

-- Create a policy that allows authenticated users to update alerts
CREATE POLICY "Allow authenticated users to update alerts" ON alerts
    FOR UPDATE USING (true);

-- Create a policy that allows authenticated users to delete alerts
CREATE POLICY "Allow authenticated users to delete alerts" ON alerts
    FOR DELETE USING (true);

-- Note: These policies are very permissive for development
-- In production, you should restrict these based on user roles and permissions
