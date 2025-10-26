import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class AdminService {
  constructor(@Inject('SUPABASE_CLIENT') private supabase: SupabaseClient) {}

  async validateAdmin(usuario: string, password: string) {
    const { data, error } = await this.supabase
      .from('admin')          // tabla en minúscula
      .select('*')
      .eq('name', usuario)    // columna 'name'
      .eq('password', password) // columna 'password'
      .single();

    if (error) return false;
    return !!data;
  }
}
