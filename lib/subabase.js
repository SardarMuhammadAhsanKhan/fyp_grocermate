import { createClient } from "@supabase/supabase-js"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Initialize Supabase client (only for authentication)
const supabaseUrl = "https://cslpyqowreyhyhvbczfk.supabase.co"
const supabaseAnonKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzbHB5cW93cmV5aHlodmJjemZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY1NDY5NzksImV4cCI6MjA2MjEyMjk3OX0.KI5Zt_XvwSO70wfFEKC2OPCZ14YqeFiupQ9hod2iSs4"

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})

export default supabase
