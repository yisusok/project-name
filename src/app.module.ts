import { Module } from '@nestjs/common';
import { SupabaseModule } from './supabase/supabase.module';
import { PlatosModule } from './platos/plato.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [SupabaseModule, PlatosModule, AdminModule],
})
export class AppModule {}
