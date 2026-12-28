import { supabase } from '@/services/supabase';
import type { TutorSession } from '@/types/tutoring';

export async function getSessions() {
  const { data, error } = await supabase.from('sessions').select('*').order('id');
  if (error) throw error;
  return data as TutorSession[];
}