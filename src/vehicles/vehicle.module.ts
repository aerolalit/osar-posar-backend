import { VehicleService } from './services';
import { VehicleSchemaName, VehicleSchema } from './schemas';
import { VehicleController } from './controllers';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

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
  providers: [VehicleService],
})
export class VehicleModule {}
