import { Module } from '@nestjs/common';
import { SupabaseModule } from './supabase/supabase.module';
import { PlatosModule } from './platos/plato.module';
import { AdminModule } from './admin/admin.module';
import { CategoriasModule } from './categorias/categorias.module';

@Module({
  imports: [SupabaseModule, PlatosModule, AdminModule,CategoriasModule],
})
export class AppModule {}
