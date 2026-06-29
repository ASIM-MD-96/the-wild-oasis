import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://amgzgdljqtaxulrxypbn.supabase.co";
const supebaseKey = "sb_publishable_WNGewoSzjojiH2qefRbhQg_o4S4A5W0";
const supabase = createClient(supabaseUrl, supebaseKey);

export default supabase;
