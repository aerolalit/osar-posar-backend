import { Module } from '@nestjs/common';
import { S3UploadService } from './services';

@Module({
  exports: [S3UploadService],
  providers: [S3UploadService],
})
export class MediaModule {}
