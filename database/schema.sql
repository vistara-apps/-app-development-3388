-- X Creatify Database Schema
-- This file contains the complete database schema for the X Creatify application

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create custom types
CREATE TYPE subscription_tier AS ENUM ('free', 'pro', 'enterprise');
CREATE TYPE product_status AS ENUM ('pending', 'approved', 'rejected', 'draft');
CREATE TYPE order_status AS ENUM ('pending', 'processing', 'completed', 'cancelled', 'refunded');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    x_handle TEXT UNIQUE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    storefront_url TEXT UNIQUE,
    subscription_tier subscription_tier DEFAULT 'free',
    stripe_customer_id TEXT,
    x_user_id TEXT,
    x_access_token TEXT,
    x_refresh_token TEXT,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE public.products (
    product_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL DEFAULT 0,
    image_url TEXT,
    x_post_url TEXT,
    status product_status DEFAULT 'pending',
    benefits TEXT[],
    target_audience TEXT,
    tags TEXT[],
    slug TEXT,
    source_analysis_id UUID,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE public.orders (
    order_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES public.products(product_id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    customer_email TEXT NOT NULL,
    customer_name TEXT,
    payment_intent_id TEXT UNIQUE,
    stripe_session_id TEXT,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'usd',
    status order_status DEFAULT 'pending',
    billing_address JSONB,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- X Post Analysis table
CREATE TABLE public.x_post_analysis (
    analysis_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    post_id TEXT NOT NULL,
    tweet_text TEXT NOT NULL,
    engagement_metrics JSONB DEFAULT '{}',
    identified_products TEXT[],
    product_potential_score INTEGER DEFAULT 0,
    analysis_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Storefront customization table
CREATE TABLE public.storefronts (
    storefront_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    store_name TEXT NOT NULL,
    tagline TEXT,
    about_section TEXT,
    welcome_message TEXT,
    brand_colors JSONB DEFAULT '{}',
    custom_css TEXT,
    custom_domain TEXT,
    is_active BOOLEAN DEFAULT true,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics table for tracking metrics
CREATE TABLE public.analytics (
    analytics_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL,
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    revenue DECIMAL(10,2) DEFAULT 0,
    orders_count INTEGER DEFAULT 0,
    conversion_rate DECIMAL(5,4) DEFAULT 0,
    traffic_sources JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, date)
);

-- Webhooks table for tracking external events
CREATE TABLE public.webhooks (
    webhook_id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    source TEXT NOT NULL, -- 'stripe', 'x', etc.
    event_type TEXT NOT NULL,
    event_id TEXT UNIQUE NOT NULL,
    payload JSONB NOT NULL,
    processed BOOLEAN DEFAULT false,
    processed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_x_handle ON public.users(x_handle);
CREATE INDEX idx_users_email ON public.users(email);
CREATE INDEX idx_users_storefront_url ON public.users(storefront_url);

CREATE INDEX idx_products_user_id ON public.products(user_id);
CREATE INDEX idx_products_status ON public.products(status);
CREATE INDEX idx_products_slug ON public.products(slug);
CREATE INDEX idx_products_created_at ON public.products(created_at DESC);

CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_product_id ON public.orders(product_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_payment_intent_id ON public.orders(payment_intent_id);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);

CREATE INDEX idx_x_post_analysis_user_id ON public.x_post_analysis(user_id);
CREATE INDEX idx_x_post_analysis_post_id ON public.x_post_analysis(post_id);
CREATE INDEX idx_x_post_analysis_created_at ON public.x_post_analysis(created_at DESC);

CREATE INDEX idx_storefronts_user_id ON public.storefronts(user_id);
CREATE INDEX idx_storefronts_custom_domain ON public.storefronts(custom_domain);

CREATE INDEX idx_analytics_user_id_date ON public.analytics(user_id, date);
CREATE INDEX idx_webhooks_source_event_type ON public.webhooks(source, event_type);
CREATE INDEX idx_webhooks_processed ON public.webhooks(processed);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_storefronts_updated_at BEFORE UPDATE ON public.storefronts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.x_post_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.storefronts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Products policies
CREATE POLICY "Users can view own products" ON public.products
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own products" ON public.products
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own products" ON public.products
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own products" ON public.products
    FOR DELETE USING (auth.uid() = user_id);

-- Public can view approved products for storefront
CREATE POLICY "Public can view approved products" ON public.products
    FOR SELECT USING (status = 'approved');

-- Orders policies
CREATE POLICY "Users can view own orders" ON public.orders
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert orders" ON public.orders
    FOR INSERT WITH CHECK (true); -- Allow anyone to create orders

CREATE POLICY "Users can update own orders" ON public.orders
    FOR UPDATE USING (auth.uid() = user_id);

-- X Post Analysis policies
CREATE POLICY "Users can view own analysis" ON public.x_post_analysis
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own analysis" ON public.x_post_analysis
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Storefronts policies
CREATE POLICY "Users can view own storefront" ON public.storefronts
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own storefront" ON public.storefronts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own storefront" ON public.storefronts
    FOR UPDATE USING (auth.uid() = user_id);

-- Public can view active storefronts
CREATE POLICY "Public can view active storefronts" ON public.storefronts
    FOR SELECT USING (is_active = true);

-- Analytics policies
CREATE POLICY "Users can view own analytics" ON public.analytics
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own analytics" ON public.analytics
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own analytics" ON public.analytics
    FOR UPDATE USING (auth.uid() = user_id);

-- Functions for common operations
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_products', (SELECT COUNT(*) FROM public.products WHERE user_id = user_uuid),
        'approved_products', (SELECT COUNT(*) FROM public.products WHERE user_id = user_uuid AND status = 'approved'),
        'total_orders', (SELECT COUNT(*) FROM public.orders WHERE user_id = user_uuid),
        'total_revenue', (SELECT COALESCE(SUM(amount), 0) FROM public.orders WHERE user_id = user_uuid AND status = 'completed'),
        'this_month_revenue', (
            SELECT COALESCE(SUM(amount), 0) 
            FROM public.orders 
            WHERE user_id = user_uuid 
            AND status = 'completed' 
            AND created_at >= date_trunc('month', CURRENT_DATE)
        )
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to generate unique storefront URL
CREATE OR REPLACE FUNCTION generate_storefront_url(base_name TEXT)
RETURNS TEXT AS $$
DECLARE
    clean_name TEXT;
    final_url TEXT;
    counter INTEGER := 0;
BEGIN
    -- Clean the base name
    clean_name := lower(regexp_replace(base_name, '[^a-zA-Z0-9]', '-', 'g'));
    clean_name := regexp_replace(clean_name, '-+', '-', 'g');
    clean_name := trim(clean_name, '-');
    
    -- Ensure minimum length
    IF length(clean_name) < 3 THEN
        clean_name := clean_name || '-store';
    END IF;
    
    final_url := clean_name;
    
    -- Check for uniqueness and add counter if needed
    WHILE EXISTS (SELECT 1 FROM public.users WHERE storefront_url = final_url) LOOP
        counter := counter + 1;
        final_url := clean_name || '-' || counter;
    END LOOP;
    
    RETURN final_url;
END;
$$ LANGUAGE plpgsql;

-- Function to create default storefront when user signs up
CREATE OR REPLACE FUNCTION create_default_storefront()
RETURNS TRIGGER AS $$
BEGIN
    -- Generate storefront URL
    NEW.storefront_url := generate_storefront_url(COALESCE(NEW.full_name, NEW.x_handle, 'user'));
    
    -- Create default storefront
    INSERT INTO public.storefronts (user_id, store_name, tagline, about_section)
    VALUES (
        NEW.id,
        COALESCE(NEW.full_name || '''s Store', NEW.x_handle || '''s Store', 'My Store'),
        'Turn your content into revenue',
        'Welcome to my storefront! Here you''ll find products and services based on my most engaging content.'
    );
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create default storefront
CREATE TRIGGER create_user_storefront
    AFTER INSERT ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION create_default_storefront();

-- Insert sample data for development (optional)
-- This can be removed in production
INSERT INTO public.users (id, x_handle, email, full_name, subscription_tier) VALUES
    ('550e8400-e29b-41d4-a716-446655440000', 'johndoe', 'john@example.com', 'John Doe', 'pro')
ON CONFLICT (id) DO NOTHING;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT SELECT ON public.products TO anon; -- For public storefront access
GRANT SELECT ON public.storefronts TO anon; -- For public storefront access
