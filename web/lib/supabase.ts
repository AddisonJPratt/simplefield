import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Types based on our data model
export interface User {
  id: string
  email: string
  business_name: string
  phone: string
  subscription_tier: 'solo' | 'crew'
  created_at: string
}

export interface Technician {
  id: string
  user_id: string
  name: string
  phone: string
  email: string
  color: string
  is_active: boolean
}

export interface Customer {
  id: string
  user_id: string
  name: string
  phone: string
  email?: string
  address: string
  notes?: string
  created_at: string
}

export interface Job {
  id: string
  user_id: string
  customer_id: string
  technician_id: string
  title: string
  description?: string
  status: 'scheduled' | 'dispatched' | 'in_progress' | 'completed' | 'cancelled'
  scheduled_date: string
  estimated_duration: number
  price: number
  deposit?: number
  address: string
  lat?: number
  lng?: number
  dispatched_at?: string
  started_at?: string
  completed_at?: string
  photos?: string[]
  notes?: string
  signature_url?: string
  created_at: string
  
  // Joined fields
  customer?: Customer
  technician?: Technician
}

export interface Invoice {
  id: string
  job_id: string
  customer_id: string
  amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  stripe_payment_intent_id?: string
  sent_at?: string
  paid_at?: string
  created_at: string
}