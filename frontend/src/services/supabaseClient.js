import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://lnssmcfgcyagayqdtohs.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxuc3NtY2ZnY3lhZ2F5cWR0b2hzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMTIyMzIsImV4cCI6MjExMTU4ODIzMn0.21SJhex5V_etaR4_rzVgyTtFgk4qyzVZLCTFCf9vtw4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);