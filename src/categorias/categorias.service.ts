import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class CategoriasService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_KEY!
    );
  }

  async findAll() {
    const { data, error } = await this.supabase.from('categoria').select('*');
    if (error) throw new Error(error.message);
    return data;
  }
}
