-- Users table policies - simplified to avoid recursion
CREATE POLICY "Users can view their own profile" ON users
    FOR SELECT USING (auth.uid() = id);

-- Allow all authenticated users to view users (for now, can be restricted later)
CREATE POLICY "Authenticated users can view users" ON users
    FOR SELECT USING (auth.role() = 'authenticated');

-- Services table policies
CREATE POLICY "All authenticated users can view services" ON services
    FOR SELECT USING (auth.role() = 'authenticated');

-- Alerts table policies
CREATE POLICY "All authenticated users can view alerts" ON alerts
    FOR SELECT USING (auth.role() = 'authenticated');

-- User services policies
CREATE POLICY "Users can view their own services" ON user_services
    FOR SELECT USING (auth.uid() = user_id);

-- Allow all authenticated users to view user_services (for now)
CREATE POLICY "Authenticated users can view user services" ON user_services
    FOR SELECT USING (auth.role() = 'authenticated');