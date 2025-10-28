import { Inject, Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';

@Injectable()
export class PlatosService {
  constructor(
    @Inject('SUPABASE_CLIENT') private supabase: SupabaseClient,
  ) {}

  async create(plato: CreatePlatoDto) {
    const { data, error } = await this.supabase
      .from('plato')
      .insert([{
        nombre: plato.nombre,
        ingredientes: plato.ingredientes,
        precio: plato.precio,
        categoria_id: plato.categoria_id
      }]);

    if (error) throw new Error(error.message);
    return data ?? [];
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('plato')
      .select('id, nombre, ingredientes, precio, categoria_id');

    if (error) throw new Error(error.message);
    return data ?? [];
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
      .from('plato')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async findCategoria(categoria_id: string) {
    const { data, error } = await this.supabase
      .from('plato')
      .select('*')
      .eq('categoria_id', parseInt(categoria_id));

    if (error) throw new Error(error.message);
    return data ?? [];
  }

  async update(id: number, plato: UpdatePlatoDto) {
    const { data, error } = await this.supabase
      .from('plato')
      .update(plato)
      .eq('id', id);
    if (error) throw new Error(error.message);
    return data ?? [];
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
      .from('plato')
      .delete()
      .eq('id', id);
    if (error) throw new Error(error.message);
    return data ?? [];
  }
}
