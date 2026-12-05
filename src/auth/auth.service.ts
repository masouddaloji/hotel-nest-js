import { BadRequestException, Injectable } from '@nestjs/common';
import { hashPassword } from '../common/utils/password.util';
import { AuthRepository } from './auth.repository';
import { RegisterUserDto } from './dto/auth.dto';
import { signAccessToken, signRefreshToken } from '../common/utils/token.utils';

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}
  async register(registerUserDto: RegisterUserDto) {
    const {
      password,
      confirmPassword: _,
      birthDate,
      email,
      nationalCode,
      ...rest
    } = registerUserDto;

    const isUserExist = await this.authRepository.checkUserExists(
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
    const user = await this.authRepository.register({
      birthDate,
      email,
      nationalCode,
      password: hashedPassword,
      ...rest,
    });

  }
}
