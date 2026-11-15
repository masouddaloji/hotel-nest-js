import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findById(id: string) {
    return this.prisma.db.orm.public.User.where({ id }).first();
  }
  async findByEmail(email: string) {
    return this.prisma.db.orm.public.User.where({ email }).first();
  }
  async create() {}
}
