import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jyxkkenvzjpejvcjjpbr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5eGtrZW52empwZWp2Y2pqcGJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2ODQyNjksImV4cCI6MjA3MjI2MDI2OX0.jII8W1pZsij0Vaa9OV3LNuTaTSCYtv19uUi0fF9FNAw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
