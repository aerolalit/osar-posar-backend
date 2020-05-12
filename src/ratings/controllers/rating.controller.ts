import { RatingToDriverDto, RatingToUserDto } from './../dtos';
import { BookingSchemaName } from './../../bookings/schemas';
import { BookingModel } from './../../bookings/models';
import { VehicleModel } from './../../vehicles/models';
import { VehicleSchemaName } from './../../vehicles/schemas';
import { UserModel } from './../../users/models';
import { UserSchemaName } from './../../users/schemas';
import { RatingService } from './../services';
import { AbstractController, ParamModel } from './../../../lib';
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RatingModel } from '../models';

@Controller('rating')
@ApiTags('Ratings')
export class RatingController extends AbstractController {
  constructor(private readonly ratingService: RatingService) {
    super();
  }

  @Get('user/:userId')
  public async getUserRating(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getUserRatings(user._id);
  }

  @Get('driver/:driverId')
  public async getDriver(
    @ParamModel(':driverId', UserSchemaName) driver: UserModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getDriverRatings(driver._id);
  }

  @Get('vehicle/:vehicleId')
  public async getVehicleRating(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getVehicleRatings(vehicle._id);
  }

  @Post('booking/:bookingId/to-driver')
  public createDriverRating(
    @ParamModel(':bookingId', BookingSchemaName) booking: BookingModel,
    @Body() dto: RatingToDriverDto,
  ): Promise<RatingModel> {
    return this.ratingService.createDriversRating(booking, dto);
  }

  @Post('booking/:bookingId/to-customer')
  public createCustomerRating(
    @ParamModel(':bookingId', BookingSchemaName) booking: BookingModel,
    @Body() dto: RatingToUserDto,
  ): Promise<RatingModel> {
    return this.ratingService.createUserRating(booking, dto);
  }
}
