import { UserModel } from './../models';
import { FileInterface } from './../../../common';
import { S3UploadService } from './../../media/services';
import { FileInterceptor } from '@nestjs/platform-express';
import { GetObjectOutput } from 'aws-sdk/clients/s3';
import {
  Controller,
  Post,
  HttpStatus,
  HttpCode,
  Body,
  Req,
  Get,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Res,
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
import { AWSContainerNameEnum } from '../../media/enums';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(
    private readonly registrationService: RegistrationService,
    private readonly userService: UserService,
    private readonly s3UploadService: S3UploadService,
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

  @Post(':id/profile-picture')
  @UseInterceptors(FileInterceptor('image'))
  public async updateProfilePicture(
    @ParamModel(':id', UserSchemaName) user: UserModel,
    @UploadedFile() file: FileInterface,
  ): Promise<any> {
    return this.s3UploadService.upload(
      AWSContainerNameEnum.ProfilePicture,
      user.id,
      file.buffer,
    );
  }

  @Get(':id/profile-picture')
  public async getProfilePicture(
    @ParamModel(':id', UserSchemaName) user: UserModel,
    @Res() response: any,
  ): Promise<any> {
    const data: GetObjectOutput = await this.s3UploadService.download(
      AWSContainerNameEnum.ProfilePicture,
      user.id,
    );
    response.set({
      'Content-disposition': 'attachment; filename=sme.png',
      'Content-length': data.ContentLength,
    });

    response.end(data.Body);
  }
}
