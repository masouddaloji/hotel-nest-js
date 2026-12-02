import { BadRequestException, Injectable } from '@nestjs/common';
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

  async create(
    data: Parameters<typeof this.prisma.db.orm.public.User.create>[0],
  ) {
    const { email, nationalCode } = data;

    const existingUser = await this.prisma.db.orm.public.User.where((user) =>
      or(user.email.eq(email), user.nationalCode.eq(nationalCode)),
    ).first();

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    return this.prisma.db.orm.public.User.create(data);
  }
}
