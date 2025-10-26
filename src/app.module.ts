import { Module } from '@nestjs/common';
import { SupabaseModule } from './supabase/supabase.module';
import { PlatosModule } from './platos/plato.module';

@Module({
  imports: [SupabaseModule, PlatosModule],
})
export class AppModule {}
