import { RatingToUserDto, RatingStarsDto, RatingToDriverDto } from './../dtos';
import { VehicleModel } from './../../vehicles/models';
import { VehicleService } from './../../vehicles/services';
import { BookingModel } from './../../bookings/models';
import { RatingSchemaName } from './../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RatingModel } from '../models';
import { RatingReceiverRoleEnum } from '../enums';

@Injectable()
export class RatingService {
  constructor(
    @InjectModel(RatingSchemaName) private readonly ratingModel: Model<RatingModel>,
    private readonly vehicleService: VehicleService,
  ) {}

  public async getDriverRatings(driverId: string): Promise<RatingModel[]> {
    return this.ratingModel.find({
      receiver: driverId,
      receiverRole: RatingReceiverRoleEnum.Driver,
      visible: true,
    });
  }

  public async getUserRatings(userId: string): Promise<RatingModel[]> {
    return this.ratingModel.find({
      receiver: userId,
      receiverRole: RatingReceiverRoleEnum.User,
      visible: true,
    });
  }

  public async getVehicleRatings(vehicleId: string): Promise<RatingModel[]> {
    return this.ratingModel.find({
      receiverRole: RatingReceiverRoleEnum.Driver,
      vehicle: vehicleId,
      visible: true,
    });
  }

  public async createDriversRating(
    booking: BookingModel,
    dto: RatingToDriverDto,
  ): Promise<RatingModel> {
    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const visibility: boolean = !!(await this.ratingModel.find({
      booking: booking._id,
      receiverRole: RatingReceiverRoleEnum.User,
    }));

    if (visibility) {
      await this.ratingModel.findOneAndUpdate(
        {
          booking: booking._id,
          receiverRole: RatingReceiverRoleEnum.User,
        },
        {
          visible: true,
        },
      );
    } else {
      // TODO send notification to user of this booking
    }

    return this.ratingModel.create({
      booking: booking._id,
      overallStar: this.calculateOverallStars(dto.stars),
      receiver: vehicle.driver,
      receiverRole: RatingReceiverRoleEnum.Driver,
      review: dto.review,
      stars: dto.stars,
      vehicle: booking.vehicle,
      visible: visibility,
    });
  }

  public async createUserRating(booking: BookingModel, dto: RatingToUserDto): Promise<RatingModel> {
    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const visibility: boolean = !!(await this.ratingModel.find({
      booking: booking._id,
      receiverRole: RatingReceiverRoleEnum.Driver,
    }));

    if (visibility) {
      await this.ratingModel.findOneAndUpdate(
        {
          booking: booking._id,
          receiverRole: RatingReceiverRoleEnum.Driver,
        },
        {
          visible: true,
        },
      );
    } else {
      // TODO send notification to driver of this booking
    }

    return this.ratingModel.create({
      booking: booking._id,
      overallStar: dto.overallStar,
      receiver: booking.customer,
      receiverRole: RatingReceiverRoleEnum.User,
      review: dto.review,
      reviewer: vehicle.driver,
      vehicle: booking.vehicle,
      visible: visibility,
    });
  }

  private calculateOverallStars(stars: RatingStarsDto): number {
    return (stars.accuracy + stars.communication + stars.timeliness + stars.value) / 4;
  }
}
