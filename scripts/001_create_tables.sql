-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  price TEXT,
  category TEXT NOT NULL DEFAULT 'Сухофрукты',
  packaging TEXT,
  country TEXT,
  published BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- News table
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Contact requests table
CREATE TABLE IF NOT EXISTS contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "Anyone can view published products" ON products
  FOR SELECT USING (published = true);

CREATE POLICY "Anyone can view published news" ON news
  FOR SELECT USING (published = true);

-- Admin policies (service role will bypass RLS)
-- For authenticated admin users
CREATE POLICY "Admins can do anything with products" ON products
  FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can do anything with news" ON news
  FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Anyone can insert contact requests" ON contact_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view contact requests" ON contact_requests
  FOR SELECT USING (auth.uid() IS NOT NULL);
