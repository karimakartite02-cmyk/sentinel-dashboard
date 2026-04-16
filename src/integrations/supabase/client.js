import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://pdigqtbplwerssjwrkky.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBkaWdxdGJwbHdlcnNzandya2t5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NzI0NjIsImV4cCI6MjA5MTA0ODQ2Mn0.iijvcXU-AS0TSYFiOqe6GmefR-ggjSQv1BtWBxH_2fI"

export const supabase = createClient(supabaseUrl, supabaseKey)