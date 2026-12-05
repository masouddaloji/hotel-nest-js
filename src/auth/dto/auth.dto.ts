import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { IsNationalCode } from '../../common/decorators/is-national-code.decorator';
import { Match } from '../../common/decorators/match.decorators';
import { Trim } from '../../common/decorators/transform.decorators';

export class RegisterUserDto {
  @Trim()
  @IsString({ message: 'Email must be a string.' })
  @IsNotEmpty({ message: 'Email is required.' })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  @MaxLength(254, { message: 'Email must not exceed 254 characters.' })
  email!: string;
  @Trim()
  @IsString({ message: 'National code must be a string.' })
  @IsNotEmpty({ message: 'National code is required.' })
  @IsNationalCode({ message: 'Please provide a valid Iranian national code.' })
  nationalCode!: string;
  @Trim()
  @IsString({ message: 'First name must be a string.' })
  @IsNotEmpty({ message: 'First name is required.' })
  @MinLength(2, { message: 'First name must be at least 2 characters long.' })
  @MaxLength(100, { message: 'First name must not exceed 100 characters.' })
  firstName!: string;
  @Trim()
  @IsString({ message: 'Last name must be a string.' })
  @IsNotEmpty({ message: 'Last name is required.' })
  @MinLength(2, { message: 'Last name must be at least 2 characters long.' })
  @MaxLength(100, { message: 'Last name must not exceed 100 characters.' })
  lastName!: string;
  @Trim()
  @IsNotEmpty({ message: 'Birth date is required.' })
  @IsDateString(
    { strict: true },
    { message: 'Birth date must be a valid ISO 8601 date.' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Birth date must use YYYY-MM-DD format.',
  })
  birthDate!: string;
  @IsString({ message: 'Password must be a string.' })
  @IsNotEmpty({ message: 'Password is required.' })
  @MinLength(12, { message: 'Password must be at least 12 characters long.' })
  @MaxLength(128, { message: 'Password must not exceed 128 characters.' })
  @Matches(/[a-z]/, {
    message: 'Password must contain at least one lowercase letter.',
  })
  @Matches(/[A-Z]/, {
    message: 'Password must contain at least one uppercase letter.',
  })
  @Matches(/\d/, { message: 'Password must contain at least one number.' })
  @Matches(/[^A-Za-z0-9\s]/, {
    message: 'Password must contain at least one special character.',
  })
  password!: string;

  @IsString({ message: 'Confirm password must be a string.' })
  @IsNotEmpty({ message: 'Confirm password is required.' })
  @MaxLength(128, {
    message: 'Confirm password must not exceed 128 characters.',
  })
  @Match('password', { message: 'Passwords do not match.' })
  confirmPassword!: string;
}
