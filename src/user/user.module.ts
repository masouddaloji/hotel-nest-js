import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { UsersRepository } from './user.repository.js';

@Module({
  controllers: [UserController],
  providers: [UsersRepository, UserService],
})
export class UserModule {}
