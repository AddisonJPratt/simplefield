-- SimpleField Database Schema
-- Run this in Supabase SQL Editor

-- Enable Row Level Security
alter table if exists public.users enable row level security;

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  business_name text not null,
  phone text,
  subscription_tier text check (subscription_tier in ('solo', 'crew')) default 'solo',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Technicians table
create table if not exists public.technicians (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  phone text,
  email text,
  color text default '#3b82f6',
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Customers table
create table if not exists public.customers (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  phone text not null,
  email text,
  address text not null,
  lat numeric,
  lng numeric,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Jobs table
create table if not exists public.jobs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  customer_id uuid references public.customers(id) on delete cascade not null,
  technician_id uuid references public.technicians(id) on delete set null,
  title text not null,
  description text,
  status text check (status in ('scheduled', 'dispatched', 'in_progress', 'completed', 'cancelled')) default 'scheduled',
  scheduled_date timestamp with time zone not null,
  estimated_duration integer default 60, -- minutes
  price numeric default 0,
  deposit numeric default 0,
  address text,
  lat numeric,
  lng numeric,
  dispatched_at timestamp with time zone,
  started_at timestamp with time zone,
  completed_at timestamp with time zone,
  photos text[] default '{}',
  notes text,
  signature_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Invoices table
create table if not exists public.invoices (
  id uuid default gen_random_uuid() primary key,
  job_id uuid references public.jobs(id) on delete cascade not null,
  customer_id uuid references public.customers(id) on delete cascade not null,
  amount numeric not null,
  status text check (status in ('draft', 'sent', 'paid', 'overdue')) default 'draft',
  stripe_payment_intent_id text,
  sent_at timestamp with time zone,
  paid_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security Policies

-- Users can only see their own data
create policy "Users can only access their own data" on public.users
  for all using (auth.uid() = id);

-- Technicians: users can only see their own technicians
create policy "Users can only access their own technicians" on public.technicians
  for all using (user_id = auth.uid());

-- Customers: users can only see their own customers
create policy "Users can only access their own customers" on public.customers
  for all using (user_id = auth.uid());

-- Jobs: users can only see their own jobs
create policy "Users can only access their own jobs" on public.jobs
  for all using (user_id = auth.uid());

-- Invoices: users can only see their own invoices
create policy "Users can only access their own invoices" on public.invoices
  for all using (
    job_id in (select id from public.jobs where user_id = auth.uid())
  );

-- Indexes for performance
create index if not exists idx_technicians_user_id on public.technicians(user_id);
create index if not exists idx_customers_user_id on public.customers(user_id);
create index if not exists idx_jobs_user_id on public.jobs(user_id);
create index if not exists idx_jobs_customer_id on public.jobs(customer_id);
create index if not exists idx_jobs_technician_id on public.jobs(technician_id);
create index if not exists idx_jobs_scheduled_date on public.jobs(scheduled_date);
create index if not exists idx_invoices_job_id on public.invoices(job_id);