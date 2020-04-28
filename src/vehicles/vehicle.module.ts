import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleService } from './services';
import { VehicleSchemaName, VehicleSchema } from './schemas';
import { VehicleController } from './controllers';
import {
  VehicleCreateVoter,
  VehicleDeleteVoter,
  VehicleUpdateVoter,
} from './voters';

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
  ],
  providers: [
    VehicleService,
    VehicleCreateVoter,
    VehicleDeleteVoter,
    VehicleUpdateVoter,
  ],
})
export class VehicleModule {}
