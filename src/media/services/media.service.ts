import { S3Service } from './s3-upload.service';
import { AWSContainerNameEnum } from './../enums/';
import { MediaSchemaName } from './../schemas/media.schema';
import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MediaModel } from '../models';
import { GetObjectOutput } from 'aws-sdk/clients/s3';

@Injectable()
export class MediaService {
  constructor(
    @InjectModel(MediaSchemaName)
    private readonly mediaModel: Model<MediaModel>,
    private readonly s3Service: S3Service,
  ) {}

  public async getKeys(container: AWSContainerNameEnum, containerId: string): Promise<string[]> {
    const media: MediaModel = await this.mediaModel.findOne({
      container,
      containerId,
    });

    return media ? media.keys : [];
  }

  public async addMedia(
    container: AWSContainerNameEnum,
    containerId: string,
    key: string,
    fileBuffer: Buffer,
  ): Promise<any> {
    let media: MediaModel = await this.mediaModel.findOne({
      container,
      containerId,
    });

    if (!media) {
      media = await this.mediaModel.create({
        container,
        containerId,
        keys: [key],
      });
    } else if (!media.keys.includes(key)) {
      media.keys.push(key);
      media.save();
    }

    await this.s3Service.upload(container + '/' + containerId + '/' + key, fileBuffer);
    return { _id: containerId, images: media.keys };
  }

  public async deleteMedia(
    container: AWSContainerNameEnum,
    containerId: string,
    key: string,
  ): Promise<any> {
    const media: MediaModel = await this.mediaModel.findOne({
      container,
      containerId,
    });

    if (!(media && media.keys.includes(key))) {
      throw new NotFoundException();
    }

    try {
      await this.s3Service.delete(container + '/' + containerId + '/' + key);
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }

    media.keys = media.keys.filter((_key: string): boolean => key !== _key);
    media.save();
    return { _id: containerId, images: media.keys };
  }

  public async getMedia(
    container: AWSContainerNameEnum,
    containerId: string,
    key: string,
    response: any,
  ): Promise<any> {
    let data: GetObjectOutput;
    try {
      data = await this.s3Service.download(container + '/' + containerId + '/' + key);
      response.set({
        'Content-disposition': 'attachment; filename=sme.png',
        'Content-length': data.ContentLength,
        'Content-Type': 'image/jpeg',
      });

      response.end(data.Body);
    } catch (err) {
      throw new NotFoundException(err.message);
    }
  }
}
