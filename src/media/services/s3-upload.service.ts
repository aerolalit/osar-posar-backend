import {
  GetObjectOutput,
  GetObjectRequest,
  PutObjectRequest,
} from 'aws-sdk/clients/s3';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import S3 from 'aws-sdk/clients/s3';

@Injectable()
export class S3Service {
  private s3: S3 = new S3();
  constructor(private readonly configService: ConfigService) {
    this.s3.config.update({
      accessKeyId: configService.get<string>('AWS_KEY_ID'),
      secretAccessKey: configService.get<string>('AWS_SECRET_ACCESS_KEY'),
    });
  }

  public async upload(key: string, buffer: Buffer): Promise<any> {
    const params: PutObjectRequest = {
      Body: buffer,
      Bucket: this.configService.get<string>('AWS_S3_BUCKET_NAME'),
      Key: key,
    };

    return this.s3.putObject(params).promise();
  }

  public async download(key: string): Promise<GetObjectOutput> {
    const params: GetObjectRequest = {
      Bucket: this.configService.get<string>('AWS_S3_BUCKET_NAME'),
      Key: key,
    };

    return this.s3.getObject(params).promise();
  }

  public async delete(key: string): Promise<any> {
    const params: GetObjectRequest = {
      Bucket: this.configService.get<string>('AWS_S3_BUCKET_NAME'),
      Key: key,
    };

    return this.s3.deleteObject(params).promise();
  }
}
