import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://sfxfputzqjwbzwgtlzcj.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmeGZwdXR6cWp3Ynp3Z3RsemNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxMjc3NTQsImV4cCI6MjA5MjcwMzc1NH0.0BkdX5tzDuhefPsCKEuXiIuzccpVLxbhQliSYjUlSyI";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);