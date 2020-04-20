import { VehicleService } from './services';
import { VehicleSchemaName, VehicleSchema } from './schemas';
import { VehicleController } from './controllers';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleCreateVoter, VehicleDeleteVoter } from './voters';

@Module({
  controllers: [VehicleController],
  imports: [
    MongooseModule.forFeature([
      {
        name: VehicleSchemaName,
        schema: VehicleSchema,
      },
    ]),
  ],
  providers: [VehicleService, VehicleCreateVoter, VehicleDeleteVoter],
})
export class VehicleModule {}
