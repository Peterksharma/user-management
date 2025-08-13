CREATE TYPE user_role AS ENUM ('Admin', 'User');
CREATE TYPE user_status AS ENUM ('Active', 'Inactive');
CREATE TYPE alert_type AS ENUM ('info', 'warning', 'error', 'success');
CREATE TYPE alert_priority AS ENUM ('Low', 'Medium', 'High', 'Critical');
CREATE TYPE service_status AS ENUM ('Active', 'Inactive');
CREATE TYPE billing_cycle AS ENUM ('Monthly', 'Yearly');
CREATE TYPE license_type AS ENUM ('Per User', 'Quantity');
CREATE TYPE user_service_status AS ENUM ('Active', 'Inactive', 'Suspended');
