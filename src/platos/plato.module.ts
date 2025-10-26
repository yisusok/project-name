import { Module } from '@nestjs/common';
import { PlatosService } from './plato.service';
import { PlatosController } from './plato.controller';

@Module({
  controllers: [PlatosController],
  providers: [PlatosService],
})
export class PlatosModule {}
