import { UserModel } from './../models';
import { FileInterface } from './../../../common';
import { S3Service } from './../../media/services';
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
  NotFoundException,
  Patch,
  Param,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  ParamModel,
  Roles,
  RolesEnum,
  UserTokenInterface,
  JwtAuthGuard,
  User,
  TokenResultInterface,
  AbstractController,
} from '../../../lib';
import { UserSchemaName } from './../schemas';
import { RequestParser } from './../../auth/services';
import {
  FastifyRequestWithIpInterface,
  RequestFingerPrintInterface,
} from './../../auth/interfaces';
import { RegistrationService, UserService } from '../services';
import { RegisterUserDto, UpdateUserDto } from '../dtos';
import { UserInterface } from '../interfaces';
import { AWSContainerNameEnum } from '../../media/enums';
import { UserUpdateVoter } from '../voters';

@ApiTags('user')
@Controller('user')
export class UserController extends AbstractController {
  constructor(
    private readonly registrationService: RegistrationService,
    private readonly userService: UserService,
    private readonly s3Service: S3Service,
  ) {
    super();
  }

  @Post('register')
  @Roles(RolesEnum.anonymous)
  @HttpCode(HttpStatus.CREATED)
  public async register(
    @Body() dto: RegisterUserDto,
    @Req() request: FastifyRequestWithIpInterface,
  ): Promise<TokenResultInterface> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(request);

    return this.registrationService.register(dto, parsedRequest);
  }

  @Get()
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async getOwnerInfo(@User() userToken: UserTokenInterface): Promise<UserInterface> {
    return this.userService.findOneById(userToken.id);
  }

  @Patch()
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async updatePersoanalInfo(
    @Body() dto: UpdateUserDto,
    @User() userToken: UserTokenInterface,
  ): Promise<UserInterface> {
    return this.userService.updateById(userToken.id, dto);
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
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async updateProfilePicture(
    @ParamModel(':id', UserSchemaName) user: UserModel,
    @User() userToken: UserTokenInterface,
    @Req() request: any,
    @UploadedFile() file: FileInterface,
  ): Promise<any> {
    await this.denyAccessUnlessGranted(UserUpdateVoter.UPDATE, user, request);

    return this.s3Service.upload(
      `${AWSContainerNameEnum.ProfilePicture}/${userToken.id}/default-picture`,
      file.buffer,
    );
  }

  @Get(':id/profile-picture')
  @Roles(RolesEnum.anonymous)
  @UseGuards(JwtAuthGuard)
  public async getProfilePicture(
    @ParamModel(':id', UserSchemaName) user: UserModel,
    @Res() response: any,
  ): Promise<any> {
    try {
      const data: GetObjectOutput = await this.s3Service.download(
        `${AWSContainerNameEnum.ProfilePicture}/${user.id}/default-picture`,
      );
      response.set({
        'Content-disposition': 'attachment; filename=image.png',
      });
      response.end(data.Body);
    } catch (err) {
      throw new NotFoundException('Image does not exist');
    }
  }

  @Patch(':id/add-expoPushToken/:expoToken')
  @Roles(RolesEnum.user)
  @UseGuards(JwtAuthGuard)
  public async updateExpoPushToken(
    @ParamModel(':id', UserSchemaName) user: UserModel,
    @Param('expoToken') expoToken: string,
  ): Promise<{}> {
    await this.userService.addExpoTokenIfNotAlreadyPresent(user, expoToken);

    return {};
  }
}
