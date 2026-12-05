import { or, type CreateInput } from '@prisma/orm-postgres/orm-client';
import type { Contract } from '../prisma/contract.js';
import { PrismaService } from '../prisma/prisma.service.js';

export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async register(data: CreateInput<Contract, 'User'>) {
    return this.prisma.db.orm.public.User.select(
      'id',
      'email',
      'firstName',
      'lastName',
      'nationalCode',
      'role',
      'birthDate',
      'createdAt',
    ).create(data);
  }

  async checkUserExists(email: string, nationalCode: string) {
    const existingUser = await this.prisma.db.orm.public.User.where((user) =>
      or(user.email.eq(email), user.nationalCode.eq(nationalCode)),
    ).first();
    return !!existingUser;
  }
}
