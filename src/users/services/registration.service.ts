import { TokenService } from './../../auth/services';
import {
  RequestFingerPrintInterface,
  TokenResultInterface,
} from './../../auth/interfaces';
import { EventDispatcher } from './../../../lib';
import { USER_REGISTRATION_EVENT } from './../constants';
import { UserModel } from '../models';
import { UserService } from './user.service';
import {
  VALIDATION_FAILED,
  BLACKLISTED_PASSWORD,
  USER_EXISTS,
} from '../constants';
import { RegisterUserDto } from '../dtos';
import {
  Injectable,
  BadRequestException,
  ConflictException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { pwnedPassword } from 'hibp';
import { passwordSchema, PasswordEncoder } from '../tools';

@Injectable()
export class RegistrationService {
  constructor(
    private readonly userService: UserService,
    private readonly eventdispatcher: EventDispatcher,
    @Inject(forwardRef(() => TokenService))
    private readonly tokenService: TokenService,
  ) {}

  public async register(
    dto: RegisterUserDto,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    await RegistrationService.validatePassword(dto.password);

    const existingUser: UserModel = await this.userService.findOneByMobileNumberOrEmail(
      dto.mobileNumber,
      dto.email,
    );

    if (existingUser) {
      throw new ConflictException(USER_EXISTS);
    }

    const user: UserModel = await this.userService.create(dto);

    user.salt = PasswordEncoder.salt();
    user.password = PasswordEncoder.encodePassword(dto.password, user.salt);

    user.save();
    await this.eventdispatcher.dispatch(USER_REGISTRATION_EVENT, { user });

    return this.tokenService.issueToken(user, parsedRequest);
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
