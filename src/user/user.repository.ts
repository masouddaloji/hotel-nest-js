import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.db.orm.public.User.select(
      'id',
      'email',
      'firstName',
      'lastName',
      'nationalCode',
      'birthDate',
      'createdAt',
    )
      .where({ isActive: true })
      .all();
  }

  async findById(id: string) {
    return this.prisma.db.orm.public.User.whereUnique({ id })
      .select(
        'id',
        'email',
        'firstName',
        'lastName',
        'nationalCode',
        'birthDate',
        'createdAt',
      )
      .first();
  }

  async update(
    id: string,
    data: Parameters<typeof this.prisma.db.orm.public.User.update>[0],
  ) {
    return await this.prisma.db.orm.public.User.select(
      'id',
      'email',
      'firstName',
      'lastName',
      'nationalCode',
      'birthDate',
      'createdAt',
    )
      .whereUnique({ id })
      .update(data);
  }
  async delete(id: string) {
    return await this.prisma.db.orm.public.User.whereUnique({ id }).update({
      isActive: false,
    });
  }
}
