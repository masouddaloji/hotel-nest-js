import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { hashPassword } from '../common/utils/password.util.js';
import { UsersRepository } from './user.repository.js';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UsersRepository) {}

  async create(createUserDto: CreateUserDto) {
    const { password, confirmPassword: _, birthDate, ...rest } = createUserDto;
    const birth = new Date(birthDate);
    if (birth >= new Date()) {
      throw new BadRequestException('Birth date must be in the past.');
    }
    const hashedPassword = await hashPassword(password);
    return this.userRepository.create({
      ...rest,
      birthDate,
      password: hashedPassword,
    });
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
