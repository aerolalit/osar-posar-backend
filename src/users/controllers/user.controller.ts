import {
  Controller,
  Post,
  HttpStatus,
  HttpCode,
  Body,
  Req,
  Get,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ParamModel, Roles, RolesEnum } from '../../../lib';
import { UserSchemaName } from './../schemas';
import { JwtAuthGuard } from './../../auth/guards';
import { RequestParser } from './../../auth/services';
import {
  FastifyRequestWithIpInterface,
  RequestFingerPrintInterface,
  TokenResultInterface,
  UserTokenInterface,
} from './../../auth/interfaces';
import { RegistrationService, UserService } from '../services';
import { RegisterUserDto } from '../dtos';
import { User } from '../../auth/decorator';
import { UserInterface } from '../interfaces';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(
    private readonly registrationService: RegistrationService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  @Roles(RolesEnum.anonymous)
  @HttpCode(HttpStatus.CREATED)
  public async register(
    @Body() dto: RegisterUserDto,
    @Req() request: FastifyRequestWithIpInterface,
  ): Promise<TokenResultInterface> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(
      request,
    );

    return this.registrationService.register(dto, parsedRequest);
  }

  @Get()
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async getOwnerInfo(
    @User() userToken: UserTokenInterface,
  ): Promise<UserInterface> {
    return this.userService.findOneById(userToken.id);
  }

  @Get(':id')
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async getUser(
    @ParamModel(':id', UserSchemaName) user: UserInterface,
  ): Promise<UserInterface> {
    return user;
  }
}
