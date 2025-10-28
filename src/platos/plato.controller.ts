import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { PlatosService } from './plato.service';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';

@Controller('platos')
export class PlatosController {
  constructor(private readonly platosService: PlatosService) {}

  @Post()
  create(@Body() createPlatoDto: CreatePlatoDto) {
    return this.platosService.create(createPlatoDto);
  }

  @Get()
  findAll() {
    return this.platosService.findAll();
  }

  // Rutas con parámetros dinámicos van AL FINAL
  @Get('categoria/:categoria_id')
  findCategoria(@Param('categoria_id') categoria_id: string) {
    return this.platosService.findCategoria(categoria_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.platosService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updatePlatoDto: UpdatePlatoDto) {
    return this.platosService.update(+id, updatePlatoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.platosService.remove(+id);
  }
}
