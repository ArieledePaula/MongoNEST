// users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async criarUsuario(dados: Partial<User>): Promise<User> {
    const novo = new this.userModel(dados);
    return novo.save();
  }

  async listarTodos(): Promise<User[]> {
    return this.userModel.find().exec();
  }
}