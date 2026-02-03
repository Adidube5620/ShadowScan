const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

let supabase = null;

if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log('[ShadowScan] Supabase client initialized');
} else {
    console.warn('[ShadowScan] Supabase credentials not found. Using mock data mode.');
}

module.exports = supabase;
