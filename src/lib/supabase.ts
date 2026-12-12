import { createClient } from '@supabase/supabase-js';

// Vite only reads .env at dev-server startup; fall back to the project's
// public anon credentials so the preview survives a server restart without env.
const FALLBACK_URL = 'https://sbodknvokfmmpblmdkdf.supabase.co';
const FALLBACK_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNib2RrbnZva2ZtbXBibG1ka2RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwOTA1NTEsImV4cCI6MjExMjY2NjU1MX0.DhK9sT5YVhCEL9JLRe8Lz5VRGMjprWXhHqt653I43xM';

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || FALLBACK_URL;
const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || FALLBACK_ANON_KEY;

export const supabase = createClient(url, anonKey);
