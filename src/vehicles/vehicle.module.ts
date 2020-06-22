import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleService } from './services';
import { VehicleSchemaName, VehicleSchema } from './schemas';
import { VehicleController } from './controllers';
import { VehicleCreateVoter, VehicleDeleteVoter, VehicleUpdateVoter } from './voters';
import { MediaModule } from '../../src/media/media.module';

@Module({
  controllers: [VehicleController],
  exports: [VehicleService],
  imports: [
    MongooseModule.forFeature([
      {
        name: VehicleSchemaName,
        schema: VehicleSchema,
      },
    ]),
    MediaModule,
  ],
  providers: [VehicleService, VehicleCreateVoter, VehicleDeleteVoter, VehicleUpdateVoter],
})
export class VehicleModule {}
