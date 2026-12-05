import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hashPassword } from '../common/utils/password.util.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersRepository } from './user.repository.js';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UsersRepository) {}

  async create(createUserDto: CreateUserDto) {
    const {
      password,
      confirmPassword: _,
      birthDate,
      email,
      nationalCode,
      ...rest
    } = createUserDto;

    const isUserExist = await this.userRepository.checkUserExists(
      email,
      nationalCode,
    );
    if (isUserExist) {
      throw new BadRequestException('User already exists');
    }

    const birth = new Date(birthDate);
    if (birth >= new Date()) {
      throw new BadRequestException('Birth date must be in the past.');
    }
    const hashedPassword = await hashPassword(password);
    return this.userRepository.create({
      ...rest,
      birthDate,
      email,
      nationalCode,
      password: hashedPassword,
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { firstName, lastName, birthDate } = updateUserDto;
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.userRepository.update(id, {
      firstName,
      lastName,
      birthDate,
    });
  }

  async findAll() {
    return await this.userRepository.findAll();
  }

  async findOne(id: string) {
    return await this.userRepository.findById(id);
  }

  async remove(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.userRepository.delete(id);
  }
}
