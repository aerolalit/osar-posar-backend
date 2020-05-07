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
} from '@nestjs/common';

@Controller('media')
@ApiTags('Media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Get(':container/:containerId/:key')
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

  @Post(':container/:containerId/:key')
  @UseInterceptors(FileInterceptor('image'))
  public async creatOrUpdateMedia(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
    @Param('key') key: string,
    @UploadedFile() file: FileInterface,
  ): Promise<any> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    await this.mediaService.addMedia(container, containerId, key, file.buffer);
  }

  @Get(':container/:containerId')
  public async getKeys(
    @Param('container') container: AWSContainerNameEnum,
    @Param('containerId') containerId: string,
  ): Promise<string[]> {
    if (!Object.values(AWSContainerNameEnum).includes(container)) {
      throw new NotFoundException('Invalid container name');
    }

    return this.mediaService.getKeys(container, containerId);
  }
}
