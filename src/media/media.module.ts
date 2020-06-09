import { MediaCreateVoter } from './voters';
import { MediaController } from './controllers';
import { MediaSchemaName, MediaSchema } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { S3Service, MediaService } from './services';

@Module({
  controllers: [MediaController],
  exports: [S3Service, MediaService],
  imports: [
    MongooseModule.forFeature([
      {
        name: MediaSchemaName,
        schema: MediaSchema,
      },
    ]),
  ],
  providers: [S3Service, MediaService, MediaCreateVoter],
})
export class MediaModule {}
