import { UsersRatingCreateVoter, DriversRatingCreateVoter } from './voters';
import { RatingController } from './controllers';
import { VehicleModule } from './../vehicles/vehicle.module';
import { RatingService } from './services';
import { RatingSchemaName, RatingSchema } from './schemas/';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  controllers: [RatingController],
  imports: [
    MongooseModule.forFeature([
      {
        name: RatingSchemaName,
        schema: RatingSchema,
      },
    ]),
    VehicleModule,
  ],
  providers: [RatingService, DriversRatingCreateVoter, UsersRatingCreateVoter],
})
export class RatingModule {}
