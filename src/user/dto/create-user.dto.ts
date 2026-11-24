import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Match } from '../../common/decorators/match.decorators';

export class CreateUserDto {
  @IsNotEmpty({
    message: 'Email is required.',
  })
  @IsEmail(
    {},
    {
      message: 'Please provide a valid email address.',
    },
  )
  @MaxLength(254, {
    message: 'Email must not exceed 254 characters.',
  })
  email!: string;
  @IsNotEmpty({
    message: 'name is required.',
  })
  @IsString({
    message: 'Name must be a string.',
  })
  @MinLength(2, {
    message: 'Name must be at least 2 characters long.',
  })
  @MaxLength(100, {
    message: 'Name must not exceed 100 characters.',
  })
  name!: string;
  @IsNotEmpty({
    message: 'Password is required.',
  })
  @IsString({
    message: 'Password must be a string.',
  })
  @MinLength(8, {
    message: 'Password must be at least 8 characters long.',
  })
  @MaxLength(128, {
    message: 'Password must not exceed 128 characters.',
  })
  @Matches(/(?=.*[a-z])/, {
    message: 'Password must contain at least one lowercase letter.',
  })
  @Matches(/(?=.*[A-Z])/, {
    message: 'Password must contain at least one uppercase letter.',
  })
  @Matches(/(?=.*\d)/, {
    message: 'Password must contain at least one number.',
  })
  @Matches(/(?=.*[@$!%*?&])/, {
    message: 'Password must contain at least one special character (@$!%*?&).',
  })
  password!: string;
  @IsNotEmpty({
    message: 'Password is required.',
  })
  @IsString({
    message: 'Password must be a string.',
  })
  @MaxLength(128, {
    message: 'Password must not exceed 128 characters.',
  })
  @Match('password', { message: 'Passwords do not match.' })
  confirmPassword!: string;
}
