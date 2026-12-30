/*
# Replace BCMIS schema with BMS schema

Drops all old BCMIS tables (projects, tasks, materials, suppliers, employees, 
attendance, expenses, equipment, safety_inspections, accidents, documents, 
notifications) and recreates the Building Management System schema.

The old profiles table is recreated with updated role CHECK constraint.
All new tables have user_id owner columns with RLS policies.
*/

-- Drop old BCMIS tables (order matters for FK dependencies)
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS documents CASCADE;
DROP TABLE IF EXISTS accidents CASCADE;
DROP TABLE IF EXISTS safety_inspections CASCADE;
DROP TABLE IF EXISTS equipment CASCADE;
DROP TABLE IF EXISTS expenses CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS suppliers CASCADE;
DROP TABLE IF EXISTS materials CASCADE;
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS buildings CASCADE;
DROP TABLE IF EXISTS projects CASCADE;

-- Drop old profiles table and recreate with BMS roles
DROP TABLE IF EXISTS profiles CASCADE;

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'Admin' CHECK (role IN ('Admin', 'Manager', 'Staff')),
  phone text,
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Buildings
CREATE TABLE IF NOT EXISTS buildings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  description text,
  number_of_floors int NOT NULL DEFAULT 1 CHECK (number_of_floors >= 0),
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Maintenance')),
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE buildings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_buildings" ON buildings;
CREATE POLICY "select_own_buildings" ON buildings FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_buildings" ON buildings;
CREATE POLICY "insert_own_buildings" ON buildings FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_buildings" ON buildings;
CREATE POLICY "update_own_buildings" ON buildings FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_buildings" ON buildings;
CREATE POLICY "delete_own_buildings" ON buildings FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Employees
CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  father_name text,
  gender text CHECK (gender IN ('Male', 'Female', 'Other')),
  phone text,
  address text,
  position text NOT NULL DEFAULT 'Staff',
  hire_date date NOT NULL DEFAULT CURRENT_DATE,
  salary numeric(12,2) NOT NULL DEFAULT 0 CHECK (salary >= 0),
  building_id uuid REFERENCES buildings(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_employees" ON employees;
CREATE POLICY "select_own_employees" ON employees FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_employees" ON employees;
CREATE POLICY "insert_own_employees" ON employees FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_employees" ON employees;
CREATE POLICY "update_own_employees" ON employees FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_employees" ON employees;
CREATE POLICY "delete_own_employees" ON employees FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Salaries
CREATE TABLE IF NOT EXISTS salaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  basic_salary numeric(12,2) NOT NULL DEFAULT 0 CHECK (basic_salary >= 0),
  allowance numeric(12,2) NOT NULL DEFAULT 0 CHECK (allowance >= 0),
  deduction numeric(12,2) NOT NULL DEFAULT 0 CHECK (deduction >= 0),
  net_salary numeric(12,2) GENERATED ALWAYS AS (basic_salary + allowance - deduction) STORED,
  payment_date date NOT NULL DEFAULT CURRENT_DATE,
  month text NOT NULL,
  status text NOT NULL DEFAULT 'Paid' CHECK (status IN ('Paid', 'Unpaid', 'Pending')),
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_salaries" ON salaries;
CREATE POLICY "select_own_salaries" ON salaries FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_salaries" ON salaries;
CREATE POLICY "insert_own_salaries" ON salaries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_salaries" ON salaries;
CREATE POLICY "update_own_salaries" ON salaries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_salaries" ON salaries;
CREATE POLICY "delete_own_salaries" ON salaries FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Rental Services (rooms, shops, offices, blocks)
CREATE TABLE IF NOT EXISTS rental_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  building_id uuid NOT NULL REFERENCES buildings(id) ON DELETE CASCADE,
  service_type text NOT NULL CHECK (service_type IN ('Room', 'Shop', 'Office', 'Block')),
  service_number text NOT NULL,
  floor int NOT NULL DEFAULT 1 CHECK (floor >= 0),
  area numeric(10,2),
  monthly_rent numeric(12,2) NOT NULL DEFAULT 0 CHECK (monthly_rent >= 0),
  status text NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Rented', 'Maintenance')),
  description text,
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  UNIQUE(building_id, service_number)
);

ALTER TABLE rental_services ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_services" ON rental_services;
CREATE POLICY "select_own_services" ON rental_services FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_services" ON rental_services;
CREATE POLICY "insert_own_services" ON rental_services FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_services" ON rental_services;
CREATE POLICY "update_own_services" ON rental_services FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_services" ON rental_services;
CREATE POLICY "delete_own_services" ON rental_services FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Tenants
CREATE TABLE IF NOT EXISTS tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  father_name text,
  national_id text,
  gender text CHECK (gender IN ('Male', 'Female', 'Other')),
  phone text,
  address text,
  registration_date date NOT NULL DEFAULT CURRENT_DATE,
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_tenants" ON tenants;
CREATE POLICY "select_own_tenants" ON tenants FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_tenants" ON tenants;
CREATE POLICY "insert_own_tenants" ON tenants FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_tenants" ON tenants;
CREATE POLICY "update_own_tenants" ON tenants FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_tenants" ON tenants;
CREATE POLICY "delete_own_tenants" ON tenants FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Rentals
CREATE TABLE IF NOT EXISTS rentals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  service_id uuid NOT NULL REFERENCES rental_services(id) ON DELETE CASCADE,
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date,
  monthly_rent numeric(12,2) NOT NULL DEFAULT 0 CHECK (monthly_rent >= 0),
  security_deposit numeric(12,2) NOT NULL DEFAULT 0 CHECK (security_deposit >= 0),
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Terminated', 'Expired')),
  notes text,
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_rentals" ON rentals;
CREATE POLICY "select_own_rentals" ON rentals FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_rentals" ON rentals;
CREATE POLICY "insert_own_rentals" ON rentals FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_rentals" ON rentals;
CREATE POLICY "update_own_rentals" ON rentals FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_rentals" ON rentals;
CREATE POLICY "delete_own_rentals" ON rentals FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Rental Payments
CREATE TABLE IF NOT EXISTS rental_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rental_id uuid NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,
  payment_month text NOT NULL,
  rent_amount numeric(12,2) NOT NULL DEFAULT 0 CHECK (rent_amount >= 0),
  electricity_cost numeric(12,2) NOT NULL DEFAULT 0 CHECK (electricity_cost >= 0),
  water_cost numeric(12,2) NOT NULL DEFAULT 0 CHECK (water_cost >= 0),
  other_utility_cost numeric(12,2) NOT NULL DEFAULT 0 CHECK (other_utility_cost >= 0),
  late_fee numeric(12,2) NOT NULL DEFAULT 0 CHECK (late_fee >= 0),
  discount numeric(12,2) NOT NULL DEFAULT 0 CHECK (discount >= 0),
  total_payment numeric(12,2) GENERATED ALWAYS AS (rent_amount + electricity_cost + water_cost + other_utility_cost + late_fee - discount) STORED,
  payment_date date,
  payment_status text NOT NULL DEFAULT 'Unpaid' CHECK (payment_status IN ('Paid', 'Unpaid', 'Partial')),
  remarks text,
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE rental_payments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_payments" ON rental_payments;
CREATE POLICY "select_own_payments" ON rental_payments FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_payments" ON rental_payments;
CREATE POLICY "insert_own_payments" ON rental_payments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_payments" ON rental_payments;
CREATE POLICY "update_own_payments" ON rental_payments FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_payments" ON rental_payments;
CREATE POLICY "delete_own_payments" ON rental_payments FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_employees_building ON employees(building_id);
CREATE INDEX IF NOT EXISTS idx_salaries_employee ON salaries(employee_id);
CREATE INDEX IF NOT EXISTS idx_services_building ON rental_services(building_id);
CREATE INDEX IF NOT EXISTS idx_rentals_tenant ON rentals(tenant_id);
CREATE INDEX IF NOT EXISTS idx_rentals_service ON rentals(service_id);
CREATE INDEX IF NOT EXISTS idx_payments_rental ON rental_payments(rental_id);