import { JwtAuthGuard } from './../../auth/guards';
import { UsersRatingCreateVoter, DriversRatingCreateVoter } from './../voters';
import { FastifyRequest } from 'fastify';
import { RatingToDriverDto, RatingToUserDto } from './../dtos';
import { BookingSchemaName } from './../../bookings/schemas';
import { BookingModel } from './../../bookings/models';
import { VehicleModel } from './../../vehicles/models';
import { VehicleSchemaName } from './../../vehicles/schemas';
import { UserModel } from './../../users/models';
import { UserSchemaName } from './../../users/schemas';
import { RatingService } from './../services';
import { AbstractController, ParamModel, Roles, RolesEnum } from './../../../lib';
import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  NotAcceptableException,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RatingModel } from '../models';
import { BookingStatusEnum } from '../../bookings';

@Controller('rating')
@ApiTags('Ratings')
@UseGuards(JwtAuthGuard)
export class RatingController extends AbstractController {
  constructor(private readonly ratingService: RatingService) {
    super();
  }

  @Get('user/:userId')
  @Roles(RolesEnum.user)
  public async getUserRating(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getUserRatings(user._id);
  }

  @Get('driver/:driverId')
  @Roles(RolesEnum.user)
  public async getDriver(
    @ParamModel(':driverId', UserSchemaName) driver: UserModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getDriverRatings(driver._id);
  }

  @Get('vehicle/:vehicleId')
  @Roles(RolesEnum.user)
  public async getVehicleRating(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<RatingModel[]> {
    return this.ratingService.getVehicleRatings(vehicle._id);
  }

  @Post('booking/:bookingId/to-driver')
  @Roles(RolesEnum.user)
  public async createDriverRating(
    @ParamModel(':bookingId', BookingSchemaName) booking: BookingModel,
    @Body() dto: RatingToDriverDto,
    @Req() request: FastifyRequest,
  ): Promise<RatingModel> {
    await this.denyAccessUnlessGranted(DriversRatingCreateVoter.CREATE, booking, request);

    if (booking.status !== BookingStatusEnum.Completed) {
      throw new NotAcceptableException('Booking is not completed');
    }

    return this.ratingService.createDriversRating(booking, dto);
  }

  @Post('booking/:bookingId/to-customer')
  @Roles(RolesEnum.user)
  public async createCustomerRating(
    @ParamModel(':bookingId', BookingSchemaName) booking: BookingModel,
    @Body() dto: RatingToUserDto,
    @Req() request: FastifyRequest,
  ): Promise<RatingModel> {
    await this.denyAccessUnlessGranted(UsersRatingCreateVoter.CREATE, booking, request);

    if (booking.status !== BookingStatusEnum.Completed) {
      throw new NotAcceptableException('Booking is not completed');
    }

    return this.ratingService.createUserRating(booking, dto);
  }
}
