import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JWTService } from './token.service.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JWTService],
  exports: [JWTService],
})
export class AuthModule {}
