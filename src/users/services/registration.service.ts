import { EventDispatcher } from './../../../lib';
import { USER_REGISTRATION_EVENT } from './../constants';
import { PasswordEncoder } from '../tools/password.encoder';
import { UserModel } from '../models/user.model';
import { UserService } from './user.service';
import {
  VALIDATION_FAILED,
  BLACKLISTED_PASSWORD,
  USER_EXISTS,
} from '../constants/password-validation-error';
import { RegisterUserDto } from '../dtos/register-user.dto';
import {
  Injectable,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { pwnedPassword } from 'hibp';
import passwordSchema from '../tools/password.schema';

@Injectable()
export class RegistrationService {
  constructor(
    private readonly userService: UserService,
    private readonly eventdispatcher: EventDispatcher,
  ) {}

  public async register(dto: RegisterUserDto, request: Request): Promise<void> {
    await RegistrationService.validatePassword(dto.password);

    const existingUser: UserModel = await this.userService.findOneByMobileNumber(
      dto.mobileNumber,
    );
    if (existingUser) {
      throw new ConflictException(USER_EXISTS);
    }

    const user: UserModel = await this.userService.create(dto);

    user.salt = PasswordEncoder.salt();
    user.password = PasswordEncoder.encodePassword(dto.password, user.salt);

    user.save();
    await this.eventdispatcher.dispatch(USER_REGISTRATION_EVENT, { user });

    return;
  }

  private static async validatePassword(password: string): Promise<void> {
    let isBlacklisted: boolean = false;
    if (password) {
      isBlacklisted = !!(await pwnedPassword(password));
    }

    if (isBlacklisted) {
      throw new BadRequestException(BLACKLISTED_PASSWORD);
    }

    if (!passwordSchema.validate(password)) {
      throw new BadRequestException(VALIDATION_FAILED);
    }
  }
}
