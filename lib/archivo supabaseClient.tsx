import { createClient} from '@supabase/supabase-js';
const supabaseUrl='https://uxinndxyybklhenudpop.supabase.co';
const supabasekey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4aW5uZHh5eWJrbGhlbnVkcG9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzAyOTQsImV4cCI6MjA3ODEwNjI5NH0.ScH9_bbIkQEIkJkgnW-l8TT8-AzyEhX0fGG-nRrXG9Y'
export const supabase = createClient( supabaseUrl, supabasekey );
