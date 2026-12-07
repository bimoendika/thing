import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export type Progress = Record<string, number>;

export async function loadProgress(): Promise<Progress> {
  if (!supabase) return {};
  try {
    const { data, error } = await supabase.from('stage_progress').select('stage_id, stars');
    if (error || !data) return {};
    const progress: Progress = {};
    for (const row of data) progress[row.stage_id] = row.stars;
    return progress;
  } catch {
    return {};
  }
}

export async function saveStageProgress(stageId: string, stars: number): Promise<void> {
  if (!supabase) return;
  try {
    const { error } = await supabase
      .from('stage_progress')
      .upsert({ stage_id: stageId, stars });
    if (error) console.error('Gagal menyimpan progres:', error.message);
  } catch (err) {
    console.error('Gagal menyimpan progres:', err);
  }
}
