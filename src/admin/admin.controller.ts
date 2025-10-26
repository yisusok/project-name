import { Controller, Post, Body } from '@nestjs/common';
import { AdminService } from './admin.service'

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  async login(@Body() body: { usuario: string; password: string }) {
    const { usuario, password } = body;
    const valid = await this.adminService.validateAdmin(usuario, password);
    return { success: valid };
  }
}
