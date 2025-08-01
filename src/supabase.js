import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://disdjeoyxfyaydupzrgb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpc2RqZW95eGZ5YXlkdXB6cmdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMjA4MDEsImV4cCI6MjA2OTU5NjgwMX0.s3UxsJlr1cIneC_dhu5r7h1Zf9r95_lBvWODmsJNtj0';

export const supabase = createClient(supabaseUrl, supabaseKey);
