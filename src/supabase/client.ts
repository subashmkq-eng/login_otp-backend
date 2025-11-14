import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ixnyycjkhxfxbzycnmgl.supabase.co";
const supabaseServiceRole = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4bnl5Y2praHhmeGJ6eWNubWdsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MDQ1NTY4NSwiZXhwIjoyMDc2MDMxNjg1fQ.IFpQLwwAVDYcPa21WLbSOD-eM4F_KvzPmME3QxMlMKQ ";

// Create typed Supabase client
export const supabase = createClient(supabaseUrl, supabaseServiceRole);
