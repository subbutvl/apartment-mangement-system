# 🗄️ ApartmentMS - Database Architecture & Migration Guide

A comprehensive guide to the database structure, relationships, and migration strategies for the ApartmentMS (Apartment Management System).

![Database Architecture](https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop)

## 📋 Table of Contents

- [Current Architecture](#current-architecture)
- [Database Schema](#database-schema)
- [Table Relationships](#table-relationships)
- [Migration Strategies](#migration-strategies)
- [Database Options](#database-options)
- [Performance Optimization](#performance-optimization)
- [Security Considerations](#security-considerations)
- [Backup & Recovery](#backup--recovery)

## 🏗️ Current Architecture

### **Current Implementation**
The application currently uses **mock data stored in React Context** for rapid prototyping and demonstration. This approach provides:

- ✅ **Fast Development** - No database setup required
- ✅ **Easy Testing** - Predictable data for demos
- ✅ **Zero Configuration** - Works out of the box
- ❌ **No Persistence** - Data resets on refresh
- ❌ **No Concurrency** - Single-user limitations
- ❌ **Limited Scalability** - Memory constraints

### **Data Storage Location**
```typescript
// Current data storage: src/contexts/DataContext.tsx
const DataProvider = () => {
  const [units, setUnits] = useState<Unit[]>(mockUnits);
  const [residents, setResidents] = useState<Resident[]>(mockResidents);
  const [bills, setBills] = useState<MaintenanceBill[]>(mockBills);
  // ... other state management
};
```

## 📊 Database Schema

### **Core Entity Overview**
```mermaid
erDiagram
    USERS ||--o{ UNITS : owns
    USERS ||--o{ SESSIONS : authenticates
    USERS ||--o{ USER_PERMISSIONS : grants
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ PASSWORD_RESETS : requests
    UNITS ||--o{ RESIDENTS : houses
    UNITS ||--o{ VEHICLES : parks
    UNITS ||--o{ DOMESTIC_STAFF : employs
    UNITS ||--o{ UTILITY_BILLS : generates
    UNITS ||--o{ MAINTENANCE_TRANSACTIONS : involves
    RESIDENTS ||--o{ COMPLAINTS : submits
    RESIDENTS ||--o{ VISITORS : approves
    RESIDENTS ||--o{ AMENITY_BOOKINGS : makes
    RESIDENTS ||--o{ SERVICE_REQUESTS : creates
    AMENITIES ||--o{ AMENITY_BOOKINGS : receives
    SERVICE_PROVIDERS ||--o{ SERVICE_REQUESTS : handles
    VENDORS ||--o{ WORK_ORDERS : executes
```

### **1. Core User Management**

#### **users**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'tenant', 'owner', 'security', 'staff')) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    unit_id UUID REFERENCES units(id),
    unit_number VARCHAR(10),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    profile_image_url VARCHAR(500),
    is_email_verified BOOLEAN DEFAULT false,
    is_phone_verified BOOLEAN DEFAULT false,
    address TEXT,
    join_date DATE DEFAULT CURRENT_DATE
);
```

#### **user_permissions**
```sql
CREATE TABLE user_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    permission VARCHAR(50) NOT NULL,
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    granted_by UUID REFERENCES users(id),
    UNIQUE(user_id, permission)
);
```

#### **sessions**
```sql
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) UNIQUE NOT NULL,
    device_info TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true
);
```

#### **password_resets**
```sql
CREATE TABLE password_resets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP,
    is_used BOOLEAN DEFAULT false
);
```

#### **user_notifications**
```sql
CREATE TABLE user_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    notification_type VARCHAR(50) NOT NULL,
    is_enabled BOOLEAN DEFAULT true,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **user_activity_logs**
```sql
CREATE TABLE user_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    details JSONB,
    performed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **units**
```sql
CREATE TABLE units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    number VARCHAR(10) NOT NULL UNIQUE,
    block VARCHAR(10) NOT NULL,
    floor INTEGER NOT NULL,
    type VARCHAR(20) NOT NULL, -- '1BHK', '2BHK', etc.
    sqft INTEGER NOT NULL,
    owner_id UUID REFERENCES users(id),
    owner_name VARCHAR(255) NOT NULL,
    owner_phone VARCHAR(20) NOT NULL,
    owner_email VARCHAR(255),
    tenant_id UUID REFERENCES users(id),
    tenant_name VARCHAR(255),
    is_rented BOOLEAN DEFAULT false,
    is_occupied BOOLEAN DEFAULT false,
    monthly_maintenance DECIMAL(10,2) NOT NULL,
    parking_count INTEGER DEFAULT 0,
    balcony_count INTEGER DEFAULT 0,
    bathroom_count INTEGER DEFAULT 1,
    facing_direction VARCHAR(20),
    furnishing_status VARCHAR(20) CHECK (furnishing_status IN ('furnished', 'semi-furnished', 'unfurnished')),
    registration_date DATE DEFAULT CURRENT_DATE,
    last_renovation_date DATE,
    monthly_rent DECIMAL(10,2),
    security_deposit DECIMAL(10,2),
    agreement_start_date DATE,
    agreement_end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **residents**
```sql
CREATE TABLE residents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20) NOT NULL,
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    type VARCHAR(20) CHECK (type IN ('owner', 'tenant')) NOT NULL,
    move_in_date DATE NOT NULL,
    move_out_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **family_members**
```sql
CREATE TABLE family_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resident_id UUID REFERENCES residents(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    relation VARCHAR(50) NOT NULL,
    age INTEGER NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **emergency_contacts**
```sql
CREATE TABLE emergency_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resident_id UUID REFERENCES residents(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    relation VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **2. Financial Management**

#### **maintenance_bills**
```sql
CREATE TABLE maintenance_bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    month VARCHAR(20) NOT NULL,
    year INTEGER NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status VARCHAR(20) CHECK (status IN ('pending', 'paid', 'overdue')) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(unit_id, month, year)
);
```

#### **bill_breakdown**
```sql
CREATE TABLE bill_breakdown (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bill_id UUID REFERENCES maintenance_bills(id) ON DELETE CASCADE,
    item VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT
);
```

#### **maintenance_transactions**
```sql
CREATE TABLE maintenance_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id UUID REFERENCES units(id),
    type VARCHAR(20) CHECK (type IN ('income', 'expense')) NOT NULL,
    category VARCHAR(50) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT NOT NULL,
    transaction_date DATE NOT NULL,
    payment_method VARCHAR(30),
    transaction_id VARCHAR(100),
    receipt_url VARCHAR(500),
    status VARCHAR(20) CHECK (status IN ('pending', 'completed', 'failed')) DEFAULT 'completed',
    due_date DATE,
    created_by VARCHAR(255) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **utility_bills**
```sql
CREATE TABLE utility_bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    bill_type VARCHAR(30) NOT NULL,
    bill_month VARCHAR(20) NOT NULL,
    bill_year INTEGER NOT NULL,
    previous_reading DECIMAL(10,2),
    current_reading DECIMAL(10,2),
    units_consumed DECIMAL(10,2),
    rate_per_unit DECIMAL(10,4),
    fixed_charges DECIMAL(10,2) DEFAULT 0,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status VARCHAR(20) CHECK (status IN ('pending', 'paid', 'overdue', 'disputed')) DEFAULT 'pending',
    bill_number VARCHAR(100),
    provider_name VARCHAR(255),
    payment_method VARCHAR(30),
    transaction_id VARCHAR(100),
    late_fees_applied DECIMAL(10,2) DEFAULT 0,
    discount_applied DECIMAL(10,2) DEFAULT 0,
    notes TEXT,
    bill_document_url VARCHAR(500),
    payment_receipt_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **3. Communication & Content**

#### **notices**
```sql
CREATE TABLE notices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(30) CHECK (type IN ('general', 'urgent', 'maintenance', 'event')) NOT NULL,
    published_by VARCHAR(255) NOT NULL,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    target_audience VARCHAR(20) CHECK (target_audience IN ('all', 'owners', 'tenants')) DEFAULT 'all',
    attachments JSONB,
    is_active BOOLEAN DEFAULT true
);
```

#### **announcements**
```sql
CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(30) NOT NULL,
    priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
    published_by VARCHAR(255) NOT NULL,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    target_audience VARCHAR(20) DEFAULT 'all',
    attachments JSONB,
    is_active BOOLEAN DEFAULT true
);
```

#### **complaints**
```sql
CREATE TABLE complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(30) CHECK (category IN ('maintenance', 'security', 'amenity', 'noise', 'other')) NOT NULL,
    priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
    status VARCHAR(20) CHECK (status IN ('open', 'in-progress', 'resolved', 'closed')) DEFAULT 'open',
    submitted_by VARCHAR(255) NOT NULL,
    unit_id UUID REFERENCES units(id),
    assigned_to VARCHAR(255),
    resolution TEXT,
    resolution_date DATE,
    resolution_by VARCHAR(255),
    images JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **4. Visitor Management**

#### **visitors**
```sql
CREATE TABLE visitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    visiting_unit VARCHAR(10) NOT NULL,
    entry_time TIMESTAMP NOT NULL,
    exit_time TIMESTAMP,
    approved_by VARCHAR(255) NOT NULL,
    vehicle_number VARCHAR(20),
    photo_url VARCHAR(500),
    id_proof VARCHAR(50),
    is_pre_approved BOOLEAN DEFAULT false,
    pass_type VARCHAR(20) CHECK (pass_type IN ('single', 'daily', 'weekly', 'monthly')),
    pass_number VARCHAR(50),
    pass_valid_from TIMESTAMP,
    pass_valid_to TIMESTAMP,
    escort_required BOOLEAN DEFAULT false,
    items TEXT,
    verified_by VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **5. Amenity Management**

#### **amenities**
```sql
CREATE TABLE amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    amenity_type VARCHAR(20) CHECK (amenity_type IN ('free', 'paid', 'subscription', 'time_slot')) NOT NULL,
    location VARCHAR(255) NOT NULL,
    capacity INTEGER,
    max_slots INTEGER,
    hourly_rate DECIMAL(10,2),
    daily_rate DECIMAL(10,2),
    monthly_rate DECIMAL(10,2),
    operating_hours_open TIME NOT NULL,
    operating_hours_close TIME NOT NULL,
    slot_duration INTEGER, -- minutes
    advance_booking_days INTEGER NOT NULL,
    max_booking_duration INTEGER, -- hours
    is_active BOOLEAN DEFAULT true,
    requires_approval BOOLEAN DEFAULT false,
    rules JSONB,
    equipment JSONB,
    amenities_list JSONB,
    images JSONB,
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **amenity_bookings**
```sql
CREATE TABLE amenity_bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    amenity_id UUID REFERENCES amenities(id) ON DELETE CASCADE,
    booked_by VARCHAR(255) NOT NULL,
    unit_id UUID REFERENCES units(id),
    booking_date DATE,
    start_time TIME,
    end_time TIME,
    purpose TEXT,
    guest_count INTEGER DEFAULT 1,
    special_requests TEXT,
    equipment_requested JSONB,
    total_amount DECIMAL(10,2) NOT NULL,
    security_deposit DECIMAL(10,2),
    status VARCHAR(20) CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')) DEFAULT 'pending',
    payment_status VARCHAR(30) CHECK (payment_status IN ('pending', 'paid', 'refunded', 'partially_refunded')) DEFAULT 'pending',
    approval_status VARCHAR(20) CHECK (approval_status IN ('pending', 'approved', 'rejected')),
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    confirmed_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(100),
    checked_in_at TIMESTAMP,
    checked_out_at TIMESTAMP,
    attendance_count INTEGER,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review TEXT,
    review_date DATE
);
```

#### **time_slots**
```sql
CREATE TABLE time_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES amenity_bookings(id) ON DELETE CASCADE,
    slot_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_recurring BOOLEAN DEFAULT false,
    recurring_days JSONB,
    recurring_end_date DATE
);
```

### **6. Service Management**

#### **service_categories**
```sql
CREATE TABLE service_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **service_providers**
```sql
CREATE TABLE service_providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    type VARCHAR(20) CHECK (type IN ('internal', 'external')) NOT NULL,
    experience INTEGER NOT NULL,
    licenses JSONB,
    certifications JSONB,
    gstin VARCHAR(15),
    rate_type VARCHAR(20) CHECK (rate_type IN ('hourly', 'fixed', 'negotiable')) NOT NULL,
    hourly_rate DECIMAL(10,2),
    fixed_rates JSONB,
    availability JSONB NOT NULL,
    is_verified BOOLEAN DEFAULT false,
    rating DECIMAL(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    total_reviews INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    joined_date DATE DEFAULT CURRENT_DATE,
    profile_picture_url VARCHAR(500),
    address TEXT,
    emergency_contact VARCHAR(20),
    notes TEXT
);
```

#### **provider_categories**
```sql
CREATE TABLE provider_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider_id UUID REFERENCES service_providers(id) ON DELETE CASCADE,
    category_id UUID REFERENCES service_categories(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    UNIQUE(provider_id, category_id)
);
```

#### **service_requests**
```sql
CREATE TABLE service_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
    status VARCHAR(20) CHECK (status IN ('new', 'assigned', 'in-progress', 'on-hold', 'completed', 'cancelled')) DEFAULT 'new',
    requested_by VARCHAR(255) NOT NULL,
    unit_id UUID REFERENCES units(id),
    preferred_date DATE,
    preferred_time TIME,
    assigned_to UUID REFERENCES service_providers(id),
    assigned_at TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    estimated_cost DECIMAL(10,2),
    actual_cost DECIMAL(10,2),
    images JSONB,
    payment_status VARCHAR(20) CHECK (payment_status IN ('pending', 'paid', 'refunded')) DEFAULT 'pending',
    payment_method VARCHAR(50),
    invoice_number VARCHAR(100),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review TEXT,
    review_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **7. Vehicle & Staff Management**

#### **vehicles**
```sql
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    type VARCHAR(20) CHECK (type IN ('car', 'bike', 'bicycle', 'other')) NOT NULL,
    plate_number VARCHAR(20) NOT NULL UNIQUE,
    model VARCHAR(100),
    color VARCHAR(50),
    owner_name VARCHAR(255) NOT NULL,
    pass_type VARCHAR(20) CHECK (pass_type IN ('resident', 'guest', 'staff')) NOT NULL,
    pass_number VARCHAR(50),
    pass_issue_date DATE,
    pass_expiry_date DATE,
    is_active BOOLEAN DEFAULT true,
    registration_document_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **domestic_staff**
```sql
CREATE TABLE domestic_staff (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    id_type VARCHAR(30) CHECK (id_type IN ('aadhar', 'voter', 'pan', 'driving_license', 'other')) NOT NULL,
    id_number VARCHAR(50) NOT NULL,
    id_document_url VARCHAR(500),
    photo_url VARCHAR(500),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    service_type VARCHAR(30) CHECK (service_type IN ('maid', 'cook', 'driver', 'gardener', 'security', 'other')) NOT NULL,
    working_days JSONB NOT NULL,
    working_hours VARCHAR(100),
    salary DECIMAL(10,2),
    join_date DATE NOT NULL,
    end_date DATE,
    is_active BOOLEAN DEFAULT true,
    access_enabled BOOLEAN DEFAULT true,
    emergency_contact VARCHAR(20),
    verification_status VARCHAR(20) CHECK (verification_status IN ('pending', 'verified', 'rejected')) DEFAULT 'pending',
    verified_by VARCHAR(255),
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **8. Vendor & Document Management**

#### **vendors**
```sql
CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    address TEXT,
    services JSONB NOT NULL,
    description TEXT,
    gstin VARCHAR(15),
    pan_number VARCHAR(10),
    contract_start_date DATE,
    contract_end_date DATE,
    monthly_rate DECIMAL(10,2),
    rating DECIMAL(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    total_reviews INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    joined_date DATE DEFAULT CURRENT_DATE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    documents JSONB,
    emergency_contact VARCHAR(20),
    working_hours VARCHAR(100),
    available_days JSONB
);
```

#### **documents**
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_type VARCHAR(20),
    file_size VARCHAR(20),
    version VARCHAR(20) DEFAULT '1.0',
    uploaded_by VARCHAR(255) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    access_level VARCHAR(20) CHECK (access_level IN ('all', 'owners', 'tenants', 'admin')) DEFAULT 'all',
    tags JSONB,
    expiry_date DATE,
    is_active BOOLEAN DEFAULT true,
    requires_approval BOOLEAN DEFAULT false,
    download_count INTEGER DEFAULT 0
);
```

## 🔗 Table Relationships

### **Primary Relationships**
```sql
-- One-to-Many Relationships
users ||--o{ units : "owner_id"
users ||--o{ sessions : "user_id"
users ||--o{ user_permissions : "user_id"
users ||--o{ password_resets : "user_id"
users ||--o{ user_notifications : "user_id"
users ||--o{ user_activity_logs : "user_id"
units ||--o{ residents : "unit_id"
units ||--o{ vehicles : "unit_id"
units ||--o{ domestic_staff : "unit_id"
units ||--o{ utility_bills : "unit_id"
units ||--o{ maintenance_bills : "unit_id"
residents ||--o{ family_members : "resident_id"
residents ||--o{ emergency_contacts : "resident_id"

-- Amenity Relationships
amenities ||--o{ amenity_bookings : "amenity_id"
amenity_bookings ||--o{ time_slots : "booking_id"

-- Service Relationships
service_providers ||--o{ service_requests : "assigned_to"
service_categories ||--o{ provider_categories : "category_id"
service_providers ||--o{ provider_categories : "provider_id"

-- Financial Relationships
maintenance_bills ||--o{ bill_breakdown : "bill_id"
```

### **Foreign Key Constraints**
```sql
-- Enable foreign key constraints for user management
ALTER TABLE user_permissions ADD CONSTRAINT fk_permissions_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE sessions ADD CONSTRAINT fk_sessions_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE password_resets ADD CONSTRAINT fk_password_resets_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE user_notifications ADD CONSTRAINT fk_notifications_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Enable foreign key constraints for core functionality
ALTER TABLE residents ADD CONSTRAINT fk_residents_unit 
    FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE;

ALTER TABLE vehicles ADD CONSTRAINT fk_vehicles_unit 
    FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE;

ALTER TABLE amenity_bookings ADD CONSTRAINT fk_bookings_amenity 
    FOREIGN KEY (amenity_id) REFERENCES amenities(id) ON DELETE CASCADE;

-- Add indexes for performance
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_unit_id ON users(unit_id);
CREATE INDEX idx_units_owner_id ON units(owner_id);
CREATE INDEX idx_residents_unit_id ON residents(unit_id);
CREATE INDEX idx_complaints_unit_id ON complaints(unit_id);
CREATE INDEX idx_visitors_visiting_unit ON visitors(visiting_unit);
CREATE INDEX idx_bookings_amenity_id ON amenity_bookings(amenity_id);
CREATE INDEX idx_bills_unit_id ON maintenance_bills(unit_id);
CREATE INDEX idx_user_permissions_user_id ON user_permissions(user_id);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_password_resets_token ON password_resets(token);
```

## 🚀 Migration Strategies

### **1. From Mock Data to PostgreSQL**

#### **Step 1: Setup PostgreSQL Database**
```bash
# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Create database
createdb apartmentms_db

# Create user
psql -c "CREATE USER apartmentms_user WITH PASSWORD 'your_password';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE apartmentms_db TO apartmentms_user;"
```

#### **Step 2: Create Migration Scripts**
```typescript
// src/migrations/001_initial_schema.sql
-- Execute all table creation scripts from above

// src/migrations/002_seed_data.sql
-- Convert mock data to INSERT statements
INSERT INTO users (id, email, password_hash, name, role, phone, is_active) VALUES
('1', 'admin@society.com', '$2b$10$...', 'Society Admin', 'admin', '+91-9876543210', true),
('2', 'resident@society.com', '$2b$10$...', 'John Doe', 'tenant', '+91-9876543211', true),
('3', 'owner@society.com', '$2b$10$...', 'Jane Smith', 'owner', '+91-9876543212', true),
('4', 'security@society.com', '$2b$10$...', 'Security Officer', 'security', '+91-9876543213', true),
('5', 'staff@society.com', '$2b$10$...', 'Maintenance Staff', 'staff', '+91-9876543214', true);

-- Insert user permissions
INSERT INTO user_permissions (user_id, permission) VALUES
('1', 'manage_users'),
('1', 'manage_units'),
('1', 'manage_finances'),
('1', 'manage_amenities'),
('2', 'book_amenities'),
('2', 'create_complaints'),
('2', 'register_visitors');
```

#### **Step 3: Update Application Code**
```typescript
// src/lib/database.ts
import { Pool } from 'pg';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};
```

### **2. From Mock Data to Supabase**

#### **Step 1: Setup Supabase Project**
```bash
# Install Supabase CLI
npm install -g @supabase/cli

# Initialize project
supabase init

# Start local development
supabase start
```

#### **Step 2: Create Database Schema**
```sql
-- In Supabase SQL Editor
-- Paste all table creation scripts

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- Example RLS policies for users table
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id::uuid);

CREATE POLICY "Admins can view all users" ON users
    FOR SELECT USING (
      EXISTS (
        SELECT 1 FROM user_permissions
        WHERE user_id = auth.uid()::uuid AND permission = 'manage_users'
      )
    );

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id::uuid);

-- Example RLS policy for units
CREATE POLICY "Users can view own units" ON units
    FOR SELECT USING (auth.uid() = owner_id::uuid);
```

#### **Step 3: Update Frontend Code**
```typescript
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Authentication functions
export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
};

export const signUp = async (email: string, password: string, userData: any) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: userData
    }
  });
  
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Example user management functions
export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data;
};

export const updateUserProfile = async (userId: string, updates: any) => {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId);
  
  if (error) throw error;
  return data;
};
```

### **3. From Mock Data to MongoDB**

#### **Step 1: Setup MongoDB**
```bash
# Install MongoDB
# Create database and collections

use apartmentms;
db.createCollection("users");
db.createCollection("sessions");
db.createCollection("units");
db.createCollection("residents");
```

#### **Step 2: Schema Design for MongoDB**
```javascript
// MongoDB schema with embedded documents for user management
{
  _id: ObjectId,
  email: "admin@society.com",
  passwordHash: "hashed_password",
  name: "Society Admin",
  role: "admin",
  phone: "+91-9876543210",
  unitNumber: null,
  unitId: null,
  isActive: true,
  createdAt: ISODate("2024-01-01"),
  updatedAt: ISODate("2024-01-01"),
  lastLogin: ISODate("2024-01-20T10:30:00Z"),
  profileImage: null,
  isEmailVerified: true,
  isPhoneVerified: true,
  address: null,
  joinDate: ISODate("2024-01-01"),
  permissions: ["manage_users", "manage_units", "manage_finances", "manage_amenities"],
  sessions: [
    {
      token: "session_token",
      deviceInfo: "Chrome Windows",
      ipAddress: "192.168.1.1",
      createdAt: ISODate("2024-01-20T10:30:00Z"),
      expiresAt: ISODate("2024-01-21T10:30:00Z"),
      isActive: true
    }
  ],
  notificationPreferences: {
    email: true,
    sms: true,
    maintenance: true,
    visitors: true,
    complaints: true,
    announcements: true
  }
}

// Units with reference to users
{
  _id: ObjectId,
  number: "A-101",
  block: "A",
  floor: 1,
  owner: {
    id: ObjectId, // Reference to users collection
    name: "John Doe",
    phone: "+91-9876543210",
    email: "john@example.com"
  },
  tenant: {
    id: ObjectId, // Reference to users collection
    name: "Mike Johnson",
    phone: "+91-9876543211"
  },
  residents: [
    {
      id: ObjectId,
      name: "John Doe",
      type: "owner",
      moveInDate: ISODate,
      familyMembers: [...]
    }
  ],
  vehicles: [...],
  domesticStaff: [...],
  bills: [...]
}
```

#### **Step 3: Update Application**
```typescript
// src/lib/mongodb.ts
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI!);

export const db = client.db('apartmentms');

// User management functions
export const getUserByEmail = async (email: string) => {
  return await db.collection('users').findOne({ email });
};

export const createUser = async (userData: any) => {
  const result = await db.collection('users').insertOne({
    ...userData,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  });
  return result.insertedId;
};

export const updateUser = async (userId: string, updates: any) => {
  return await db.collection('users').updateOne(
    { _id: new ObjectId(userId) },
    { 
      $set: {
        ...updates,
        updatedAt: new Date()
      }
    }
  );
};

export const getUserPermissions = async (userId: string) => {
  const user = await db.collection('users').findOne(
    { _id: new ObjectId(userId) },
    { projection: { permissions: 1 } }
  );
  return user?.permissions || [];
};
```

## 💾 Database Options

### **1. PostgreSQL (Recommended for Production)**
```pros-cons
✅ PROS:
- ACID compliance
- Advanced SQL features
- Excellent performance
- Strong consistency
- Rich ecosystem
- JSON/JSONB support
- Role-based access control ideal for user management

❌ CONS:
- More complex setup
- Requires server management
- Learning curve for optimization
```

**Best For:** Large-scale deployments, complex queries, data integrity requirements, comprehensive user management systems

### **2. Supabase (Recommended for MVP/Startups)**
```pros-cons
✅ PROS:
- PostgreSQL-based
- Built-in authentication
- User management out of the box
- Real-time subscriptions
- Auto-generated APIs
- Easy deployment
- Row Level Security
- Passwordless auth options

❌ CONS:
- Vendor lock-in
- Pricing at scale
- Limited customization
```

**Best For:** Rapid prototyping, small to medium applications, real-time features, projects needing quick user authentication setup

### **3. MongoDB (Document-based)**
```pros-cons
✅ PROS:
- Flexible schema
- Horizontal scaling
- JSON-native
- Fast development
- Good for nested data
- Works well with profile data

❌ CONS:
- Eventual consistency
- Memory usage
- Complex transactions
- Learning curve
- Less built-in security for user data
```

**Best For:** Flexible data models, rapid iteration, embedded documents, applications with complex user profiles

### **4. SQLite (Development/Small Scale)**
```pros-cons
✅ PROS:
- Zero configuration
- File-based
- Fast for small data
- Perfect for development
- No server required

❌ CONS:
- No concurrent writes
- Limited scalability
- No built-in networking
- Single database file
- Limited user management features
```

**Best For:** Development, testing, single-user applications, local authentication

### **5. MySQL/MariaDB (Traditional Choice)**
```pros-cons
✅ PROS:
- Wide adoption
- Good performance
- Strong ecosystem
- Mature tooling
- Cost-effective

❌ CONS:
- Limited JSON support
- Less advanced features
- Strict mode issues
- Oracle ownership
```

**Best For:** Traditional web applications, existing MySQL infrastructure, simpler user management needs

## ⚡ Performance Optimization

### **Indexing Strategy**
```sql
-- Primary indexes for user management
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_unit_id ON users(unit_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX idx_password_resets_token ON password_resets(token);
CREATE INDEX idx_user_permissions_permission ON user_permissions(permission);

-- Composite indexes for complex queries
CREATE INDEX idx_user_role_active ON users(role, is_active);
CREATE INDEX idx_user_unit_role ON users(unit_id, role);

-- Partial indexes for better performance
CREATE INDEX idx_active_users ON users(role) 
WHERE is_active = true;
```

### **Query Optimization**
```sql
-- Efficient user search
SELECT id, name, email, role, unit_number 
FROM users 
WHERE role = 'tenant' AND is_active = true
ORDER BY name ASC 
LIMIT 20 OFFSET 0;

-- Efficient permission check
SELECT EXISTS(
  SELECT 1 FROM user_permissions 
  WHERE user_id = '1' AND permission = 'manage_users'
) as has_permission;

-- User activity metrics
SELECT 
    DATE_TRUNC('day', last_login) as login_day,
    role,
    COUNT(*) as user_count
FROM users
WHERE last_login IS NOT NULL
GROUP BY DATE_TRUNC('day', last_login), role
ORDER BY login_day DESC
LIMIT 30;
```

### **Connection Pooling**
```typescript
// PostgreSQL connection pooling with user-specific settings
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'apartmentms',
  user: 'apartmentms_user',
  password: 'password',
  max: 20, // maximum number of connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
```

## 🔒 Security Considerations

### **1. Authentication & Authorization**
```sql
-- Row Level Security (RLS) for Supabase/PostgreSQL
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Users can only view/update their own profile
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id::uuid);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id::uuid);

-- Admins can manage all users
CREATE POLICY "Admins can manage all users" ON users
    FOR ALL TO authenticated
    USING (
      EXISTS (
        SELECT 1 FROM user_permissions
        WHERE user_id = auth.uid()::uuid AND permission = 'manage_users'
      )
    );
```

### **2. Data Encryption**
```sql
-- Encrypt sensitive data at rest
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Store encrypted phone numbers
ALTER TABLE users ADD COLUMN phone_encrypted bytea;
UPDATE users SET phone_encrypted = pgp_sym_encrypt(phone, 'encryption_key');

-- Password hashing using bcrypt
CREATE OR REPLACE FUNCTION hash_password(password text) RETURNS text AS $$
BEGIN
  RETURN crypt(password, gen_salt('bf', 10));
END;
$$ LANGUAGE plpgsql;

-- Password verification
CREATE OR REPLACE FUNCTION verify_password(password text, hashed_password text) RETURNS boolean AS $$
BEGIN
  RETURN hashed_password = crypt(password, hashed_password);
END;
$$ LANGUAGE plpgsql;
```

### **3. Input Validation**
```typescript
// Server-side validation with Zod for user data
import { z } from 'zod';

const UserSchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^\+?[\d\s-()]{10,}$/, "Invalid phone number format"),
  role: z.enum(['admin', 'tenant', 'owner', 'security', 'staff']),
  unitNumber: z.string().optional(),
  address: z.string().optional(),
});

// Validate before database insertion
const validatedUser = UserSchema.parse(userData);
```

### **4. SQL Injection Prevention**
```typescript
// Always use parameterized queries for user operations
const getUserById = async (id: string) => {
  // ✅ SAFE: Parameterized query
  const result = await pool.query(
    'SELECT id, email, name, role, unit_number, is_active FROM users WHERE id = $1',
    [id]
  );
  
  // ❌ DANGEROUS: String concatenation
  // const result = await pool.query(`SELECT * FROM users WHERE id = '${id}'`);
  
  return result.rows[0];
};
```

### **5. Session Management Security**
```typescript
// Secure session management
const createSession = async (userId: string, deviceInfo: string, ipAddress: string) => {
  // Generate cryptographically secure random token
  const token = crypto.randomBytes(48).toString('hex');
  
  // Set expiration (e.g., 24 hours from now)
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 24);
  
  // Store session in database
  const { data, error } = await supabase
    .from('sessions')
    .insert([
      { 
        user_id: userId, 
        token, 
        device_info: deviceInfo,
        ip_address: ipAddress,
        expires_at: expiresAt.toISOString(),
        is_active: true
      }
    ]);
  
  if (error) throw error;
  return token;
};

// Validate session
const validateSession = async (token: string) => {
  const { data, error } = await supabase
    .from('sessions')
    .select('user_id, expires_at, is_active')
    .eq('token', token)
    .single();
  
  if (error || !data) return null;
  
  // Check if session is expired or inactive
  if (!data.is_active || new Date(data.expires_at) < new Date()) {
    // Invalidate expired session
    await supabase
      .from('sessions')
      .update({ is_active: false })
      .eq('token', token);
    return null;
  }
  
  return data.user_id;
};
```

## 🔄 Backup & Recovery

### **PostgreSQL Backup Strategy**
```bash
# Full database backup including user data
pg_dump -h localhost -U apartmentms_user -d apartmentms_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Backup only user management tables
pg_dump -h localhost -U apartmentms_user -d apartmentms_db -t users -t user_permissions -t sessions -t password_resets > user_backup_$(date +%Y%m%d_%H%M%S).sql

# Automated backup script
#!/bin/bash
BACKUP_DIR="/var/backups/apartmentms"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -h localhost -U apartmentms_user apartmentms_db | gzip > "$BACKUP_DIR/backup_$DATE.sql.gz"

# Keep only last 30 days of backups
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +30 -delete
```

### **Point-in-Time Recovery**
```bash
# Enable WAL archiving in postgresql.conf
wal_level = replica
archive_mode = on
archive_command = 'cp %p /var/lib/postgresql/wal_archive/%f'

# Restore to specific point in time
pg_basebackup -h localhost -D /var/lib/postgresql/backup -U apartmentms_user -v -P -W
```

### **Supabase Backup**
```typescript
// Automated backup using Supabase API with focus on user data
const backupUserData = async () => {
  const tables = ['users', 'user_permissions', 'sessions'];
  const backup = {};
  
  for (const table of tables) {
    const { data } = await supabase.from(table).select('*');
    backup[table] = data;
  }
  
  // Store backup in external storage
  await uploadToS3(JSON.stringify(backup), `user_backup_${Date.now()}.json`);
};
```

## 🔧 Environment Setup

### **Development Environment**
```env
# .env.development
DATABASE_URL=postgresql://apartmentms_user:password@localhost:5432/apartmentms_dev
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
ENCRYPTION_KEY=your_encryption_key
PASSWORD_PEPPER=your_password_pepper
SESSION_DURATION=86400
```

### **Production Environment**
```env
# .env.production
DATABASE_URL=postgresql://user:pass@prod-host:5432/apartmentms_prod
NODE_ENV=production
JWT_SECRET=production_jwt_secret
ENCRYPTION_KEY=production_encryption_key
PASSWORD_PEPPER=production_password_pepper
SESSION_DURATION=43200
REDIS_URL=redis://localhost:6379
```

### **Docker Configuration with User Management**
```dockerfile
# docker-compose.yml for development
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: apartmentms
      POSTGRES_USER: apartmentms_user
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./migrations:/docker-entrypoint-initdb.d

  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
    command: redis-server --requirepass your_redis_password
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

## 📈 Monitoring & Analytics

### **User Activity Monitoring**
```sql
-- Monitor user logins
SELECT 
    u.name,
    u.role,
    u.last_login,
    COUNT(s.id) as active_sessions
FROM users u
LEFT JOIN sessions s ON u.id = s.user_id AND s.is_active = true
GROUP BY u.id
ORDER BY u.last_login DESC NULLS LAST;

-- Track permission changes
SELECT 
    u.name as affected_user,
    p.permission,
    p.granted_at,
    admin.name as granted_by
FROM user_permissions p
JOIN users u ON p.user_id = u.id
LEFT JOIN users admin ON p.granted_by = admin.id
ORDER BY p.granted_at DESC;

-- Check user distribution by role
SELECT 
    role, 
    COUNT(*) as user_count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM users), 2) as percentage
FROM users
GROUP BY role
ORDER BY user_count DESC;
```

### **Performance Metrics**
```typescript
// Database query logging
const logUserQuery = (query: string, duration: number, userId: string) => {
  if (duration > 1000) { // Log slow queries
    console.warn(`Slow query for user ${userId}: ${query} (${duration}ms)`);
  }
};

// Track important user metrics
const trackUserMetrics = {
  newRegistration: () => incrementCounter('users.registered'),
  login: (role: string) => {
    incrementCounter('users.login');
    incrementCounter(`users.login.${role}`);
  },
  passwordReset: () => incrementCounter('users.password_reset'),
  profileUpdate: () => incrementCounter('users.profile_updated'),
  sessionExpired: () => incrementCounter('users.session_expired')
};
```

## 🚀 Next Steps

### **Immediate Actions**
1. **Choose Database** - Select based on requirements and scale
2. **Setup User Tables** - Create user management schema
3. **Implement Authentication** - Connect to chosen auth provider
4. **Create Migration Scripts** - Convert mock user data to SQL
5. **Update Application Code** - Replace Context auth with database auth
6. **Implement Session Management** - Secure session handling
7. **Setup User Permissions** - Role-based access control

### **Production Considerations**
1. **Security Audit** - Penetration testing and security review for user data
2. **Password Policies** - Implement password strength requirements
3. **Account Recovery** - Set up secure password reset flows
4. **Backup Strategy** - Regular backups of user data
5. **Monitoring** - Track login attempts and suspicious activity
6. **Data Retention** - Establish policies for user data retention and deletion
7. **GDPR Compliance** - Ensure user privacy and data protection

---

**Database Architecture designed for scalability and maintainability**

*Last updated: January 2025*