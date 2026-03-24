// users.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  criar(@Body() body) {
    return this.usersService.criarUsuario(body);
  }

  @Get()
  listar() {
    return this.usersService.listarTodos();
  }
}
