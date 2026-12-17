import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ddyrhzwzhitxgjkmcmjw.supabase.co';
const supabaseKey = 'sb_publishable_AdZIAf7j9wZw46SOgFOg4Q_LeQHNCUt';

export const supabase = createClient(supabaseUrl, supabaseKey);
