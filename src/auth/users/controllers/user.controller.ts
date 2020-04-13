import { ApiTags } from '@nestjs/swagger';
import { RegistrationService } from '../services/registration.service';
import { RegisterUserDto } from '../dtos/register-user.dto';
import {
  Controller,
  Post,
  HttpStatus,
  HttpCode,
  Body,
  Req,
} from '@nestjs/common';
import { UserService } from '../services';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly registrationService: RegistrationService,
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  public async register(
    @Body() dto: RegisterUserDto,
    @Req() request: any,
  ): Promise<any> {
    return this.registrationService.register(dto, request);
  }
}
