-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name STRING NOT NULL,
  last_name STRING NOT NULL,
  phone STRING NOT NULL UNIQUE,
  email STRING UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  only_one_address BOOL DEFAULT false
);

-- Addresses table
CREATE TABLE IF NOT EXISTS addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  address_line1 STRING NOT NULL,
  address_line2 STRING,
  city STRING,
  state STRING,
  pincode STRING,
  country STRING,
  is_primary BOOL DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes for faster search
CREATE INDEX IF NOT EXISTS idx_address_city ON addresses (city);
CREATE INDEX IF NOT EXISTS idx_address_state ON addresses (state);
CREATE INDEX IF NOT EXISTS idx_address_pincode ON addresses (pincode);
