-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";

-- Users table (extends auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  tier text not null default 'free' check (tier in ('free', 'pro')),
  pro_expires_at timestamptz,
  onboarding_completed boolean default false,
  onboarding_preferences jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Listings table
create table if not exists public.listings (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  category text not null check (category in ('restaurant', 'beauty', 'clothing', 'grocery', 'lifestyle')),
  description text,
  address text,
  city text,
  state text,
  lat numeric(10, 7),
  lng numeric(10, 7),
  phone text,
  website text,
  hours jsonb,
  tags text[] default '{}',
  is_verified boolean default false,
  certification_level text check (certification_level in ('fully_vegan', 'vegan_friendly', 'plant_based')),
  price_range int check (price_range between 1 and 4),
  image_url text,
  is_featured boolean default false,
  is_early_access boolean default false,
  submitted_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists listings_category_idx on public.listings(category);
create index if not exists listings_city_idx on public.listings(city);
create index if not exists listings_slug_idx on public.listings(slug);
create index if not exists listings_name_trgm_idx on public.listings using gin(name gin_trgm_ops);

-- Bookmarks table
create table if not exists public.bookmarks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, listing_id)
);

create index if not exists bookmarks_user_idx on public.bookmarks(user_id);

-- Reviews table
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text,
  photo_urls text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reviews_listing_idx on public.reviews(listing_id);
create index if not exists reviews_user_idx on public.reviews(user_id);

-- Deals table
create table if not exists public.deals (
  id uuid primary key default uuid_generate_v4(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  title text not null,
  description text,
  promo_code text,
  expires_at timestamptz,
  pro_only boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists deals_listing_idx on public.deals(listing_id);

-- Subscriptions table
create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  stripe_subscription_id text unique,
  stripe_customer_id text,
  status text not null default 'inactive',
  current_period_end timestamptz,
  plan text check (plan in ('monthly', 'yearly')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists subscriptions_user_idx on public.subscriptions(user_id);
create index if not exists subscriptions_stripe_sub_idx on public.subscriptions(stripe_subscription_id);
create index if not exists subscriptions_stripe_cust_idx on public.subscriptions(stripe_customer_id);

-- Listing submissions (user-submitted)
create table if not exists public.listing_submissions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete set null,
  name text not null,
  category text not null,
  address text,
  city text,
  state text,
  phone text,
  website text,
  description text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- RLS Policies
alter table public.users enable row level security;
alter table public.listings enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reviews enable row level security;
alter table public.deals enable row level security;
alter table public.subscriptions enable row level security;
alter table public.listing_submissions enable row level security;

-- Users: users can read/update their own record
create policy "users_select_own" on public.users for select using (auth.uid() = id);
create policy "users_update_own" on public.users for update using (auth.uid() = id);
create policy "users_insert_own" on public.users for insert with check (auth.uid() = id);

-- Listings: public read for restaurant category, pro-only for others (enforced in app layer too)
create policy "listings_select_all" on public.listings for select using (true);

-- Bookmarks: users manage their own
create policy "bookmarks_select_own" on public.bookmarks for select using (auth.uid() = user_id);
create policy "bookmarks_insert_own" on public.bookmarks for insert with check (auth.uid() = user_id);
create policy "bookmarks_delete_own" on public.bookmarks for delete using (auth.uid() = user_id);

-- Reviews: public read, pro users write (enforced in app layer)
create policy "reviews_select_all" on public.reviews for select using (true);
create policy "reviews_insert_own" on public.reviews for insert with check (auth.uid() = user_id);
create policy "reviews_update_own" on public.reviews for update using (auth.uid() = user_id);
create policy "reviews_delete_own" on public.reviews for delete using (auth.uid() = user_id);

-- Deals: public read
create policy "deals_select_all" on public.deals for select using (true);

-- Subscriptions: users see their own
create policy "subscriptions_select_own" on public.subscriptions for select using (auth.uid() = user_id);

-- Listing submissions: users manage their own
create policy "submissions_insert_own" on public.listing_submissions for insert with check (auth.uid() = user_id);
create policy "submissions_select_own" on public.listing_submissions for select using (auth.uid() = user_id);

-- Service role bypass (for webhook handlers)
create policy "service_role_users_all" on public.users for all using (auth.role() = 'service_role');
create policy "service_role_subscriptions_all" on public.subscriptions for all using (auth.role() = 'service_role');
create policy "service_role_listings_all" on public.listings for all using (auth.role() = 'service_role');

-- Auto-create user profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.users (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Update timestamps function
create or replace function public.update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger update_users_updated_at before update on public.users
  for each row execute procedure public.update_updated_at_column();

create trigger update_listings_updated_at before update on public.listings
  for each row execute procedure public.update_updated_at_column();

create trigger update_reviews_updated_at before update on public.reviews
  for each row execute procedure public.update_updated_at_column();

create trigger update_subscriptions_updated_at before update on public.subscriptions
  for each row execute procedure public.update_updated_at_column();
