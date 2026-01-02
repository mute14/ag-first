-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table (handled via triggers usually, but explicit here for reference)
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  role text check (role in ('admin', 'user')) default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable RLS
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

-- Create items table
create table items (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  barcode_value text unique not null,
  total_quantity integer default 1,
  available_quantity integer default 1,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable RLS
alter table items enable row level security;
create policy "Items are viewable by everyone." on items for select using (true);
create policy "Admins can insert items." on items for insert with check (
  exists ( select 1 from profiles where id = auth.uid() and role = 'admin' )
);
create policy "Admins can update items." on items for update using (
  exists ( select 1 from profiles where id = auth.uid() and role = 'admin' )
);

-- Create reservations table
create table reservations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  item_id uuid references items(id) not null,
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  status text check (status in ('pending', 'active', 'completed', 'cancelled')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table reservations enable row level security;
create policy "Users can view own reservations." on reservations for select using (auth.uid() = user_id);
create policy "Users can create reservations." on reservations for insert with check (auth.uid() = user_id);

-- Create transactions table
create table transactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  item_id uuid references items(id) not null,
  type text check (type in ('checkout', 'return')) not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table transactions enable row level security;
create policy "Users can view own transactions." on transactions for select using (auth.uid() = user_id);
create policy "Users can create transactions." on transactions for insert with check (auth.uid() = user_id);
