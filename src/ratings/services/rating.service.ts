import { RatingToUserDto, RatingStarsDto, RatingToDriverDto } from './../dtos';
import { VehicleModel } from './../../vehicles/models';
import { VehicleService } from './../../vehicles/services';
import { BookingModel } from './../../bookings/models';
import { RatingSchemaName } from './../schemas';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RatingModel } from '../models';
import { RatingReceiverRoleEnum } from '../enums';
import { BookingStatusEnum } from '../../bookings';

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
    await this.denyIfBookingNotRatable(booking, RatingReceiverRoleEnum.Driver);

    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const visibility: boolean = !!(await this.ratingModel.findOne({
      booking: booking._id,
      receiverRole: RatingReceiverRoleEnum.User,
    }));
    console.log(visibility);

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
      reviewer: booking.customer,
      stars: dto.stars,
      vehicle: booking.vehicle,
      visible: visibility,
    });
  }

  public async createUserRating(booking: BookingModel, dto: RatingToUserDto): Promise<RatingModel> {
    await this.denyIfBookingNotRatable(booking, RatingReceiverRoleEnum.User);

    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const visibility: boolean = !!(await this.ratingModel.findOne({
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

  private async denyIfBookingNotRatable(
    booking: BookingModel,
    role: RatingReceiverRoleEnum,
  ): Promise<void> {
    if (booking.status !== BookingStatusEnum.Completed) {
      throw new NotAcceptableException('Booking is not completed');
    }

    const reviewExists: boolean = !!(await this.ratingModel.findOne({
      booking: booking._id,
      receiverRole: role,
    }));
    if (reviewExists) {
      throw new NotAcceptableException('This booking is already reviewed');
    }
  }

  private calculateOverallStars(stars: RatingStarsDto): number {
    return (stars.accuracy + stars.communication + stars.timeliness + stars.value) / 4;
  }
}
