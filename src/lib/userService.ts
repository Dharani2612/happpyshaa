import { supabase } from '@/integrations/supabase/client';

/**
 * Create or update a user profile in the `profiles` table.
 * @param userId Supabase auth user UUID
 * @param email User email address
 * @param fullName Optional full name
 * @param metadata Optional JSONB metadata (e.g., horunals)
 */
export const createUserProfile = async (
  userId: string,
  email: string,
  fullName?: string,
  metadata?: any,
) => {
  const { data, error } = await supabase.from('profiles').upsert({
    id: userId,
    email,
    full_name: fullName,
    metadata,
  });
  if (error) throw error;
  return data;
};

export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) throw error;
  return data;
};

export const updateUserProfile = async (
  userId: string,
  updates: Partial<{ full_name: string; metadata: any }>,
) => {
  const { data, error } = await supabase.from('profiles').update(updates).eq('id', userId);
  if (error) throw error;
  return data;
};
