import { createClient } from '@supabase/supabase-js'

// En mode démo, ces valeurs peuvent rester vides — le client n'est pas utilisé.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

export const supabase = createClient(url, key)

// Bascule centrale : true = données fictives locales, false = vrai Supabase.
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false'
