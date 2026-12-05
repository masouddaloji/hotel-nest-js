import { Injectable } from '@nestjs/common';
import { or } from '@prisma/orm-postgres/orm-client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.db.orm.public.User.whereUnique({ id }).first();
  }

  async findByEmail(email: string) {
    return this.prisma.db.orm.public.User.whereUnique({ email }).first();
  }

  async findByNationalCode(nationalCode: string) {
    return this.prisma.db.orm.public.User.whereUnique({ nationalCode }).first();
  }

  async checkUserExists(email: string, nationalCode: string) {
    const existingUser = await this.prisma.db.orm.public.User.where((user) =>
      or(user.email.eq(email), user.nationalCode.eq(nationalCode)),
    ).first();
    return !!existingUser;
  }

  async create(
    data: Parameters<typeof this.prisma.db.orm.public.User.create>[0],
  ) {
    return this.prisma.db.orm.public.User.create(data);
  }
  
  async update(
    id: string,
    data: Parameters<typeof this.prisma.db.orm.public.User.update>[0],
  ) {
    return await this.prisma.db.orm.public.User.whereUnique({ id }).update(
      data,
    );
  }
}
