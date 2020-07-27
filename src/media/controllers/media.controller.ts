import { FastifyRequest } from 'fastify';
import { MediaCreateVoter } from './../voters';
import { FileInterface } from './../../../common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AWSContainerNameEnum } from './../enums';
import { MediaService } from './../services';
import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  Get,
  Param,
  NotFoundException,
  Res,
  Post,
  UseInterceptors,
  UploadedFile,
  UseGuards,
  Req,
  Delete,
} from '@nestjs/common';
import { Roles, JwtAuthGuard, RolesEnum, AbstractController } from '../../../lib';

@Controller('media')
@ApiTags('Media')
@UseGuards(JwtAuthGuard)
export class MediaController extends AbstractController {
  constructor(private readonly mediaService: MediaService) {
    super();
  }

  @Get(':container/:containerId')
  @Roles(RolesEnum.anonymous)
  public async getKeys(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
  ): Promise<string[]> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    return this.mediaService.getKeys(container, containerId);
  }

  @Get(':container/:containerId/:key')
  @Roles(RolesEnum.anonymous)
  public async getMedia(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
    @Param('key') key: string,
    @Res() response: any,
  ): Promise<any> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }
    await this.mediaService.getMedia(container, containerId, key, response);
  }

  @Post(':container/:containerId')
  @Roles(RolesEnum.user)
  @UseInterceptors(FileInterceptor('image'))
  public async createMedia(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
    @UploadedFile() file: FileInterface,
    @Req() request: FastifyRequest,
  ): Promise<any> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    await this.denyAccessUnlessGranted(
      MediaCreateVoter.CREATE,
      {
        container,
        containerId,
      },
      request,
    );

    return this.mediaService.addMedia(container, containerId, file.originalname, file.buffer);
  }

  @Post(':container/:containerId/:key')
  @Roles(RolesEnum.user)
  @UseInterceptors(FileInterceptor('image'))
  public async updateMedia(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
    @Param('key') key: string,
    @UploadedFile() file: FileInterface,
    @Req() request: FastifyRequest,
  ): Promise<any> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    await this.denyAccessUnlessGranted(
      MediaCreateVoter.CREATE,
      {
        container,
        containerId,
        key,
      },
      request,
    );

    return this.mediaService.addMedia(container, containerId, key, file.buffer);
  }

  @Delete(':container/:containerId/:key')
  @Roles(RolesEnum.user)
  public async deleteMedia(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
    @Param('key') key: string,
    @Req() request: FastifyRequest,
  ): Promise<any> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    await this.denyAccessUnlessGranted(
      MediaCreateVoter.CREATE,
      {
        container,
        containerId,
        key,
      },
      request,
    );

    return this.mediaService.deleteMedia(container, containerId, key);
  }
}
