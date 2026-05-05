import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bajccfpcinxwmjntoqpd.supabase.co';
const supabaseKey = 'sb_publishable_cYGpz4toePCIx6MTewDYyQ_fWzpK8ra'

export const supabase = createClient(supabaseUrl, supabaseKey);