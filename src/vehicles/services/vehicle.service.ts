import { PriceByDistanceUnitEnum, VehicleStatusEnum } from './../enums';
import { VehicleSearchDto } from './../../calendars/dtos';
import { EventDispatcher } from './../../../lib';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as $ from 'mongo-dot-notation';
import {
  CreateVehicleDto,
  UpdateVehicleDto,
  RecentLocationDto,
  VehiclePricingDto,
} from './../dtos';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import {
  VehicelDistanceInterface,
  VehicleWithImagesInterface,
  VehicleInterface,
} from '../interfaces';
import {
  VEHICLE_REGISTRATION_EVENT,
  VEHICLE_DELETED_EVENT,
  VEHICLE_DRIVER_UPDATED,
} from '../constants';
import { ONLINE_THRESHOLD_HOURS } from '../../calendars/constants';
import { MediaService } from '../../../src/media/services';
import { AWSContainerNameEnum } from '../../../src/media/enums';

@Injectable()
export class VehicleService {
  constructor(
    @InjectModel(VehicleSchemaName)
    private readonly vehicleModel: Model<VehicleModel>,
    private readonly eventDispatcher: EventDispatcher,
    private readonly mediaService: MediaService,
  ) {}

  public async findAllByUserId(userId: string): Promise<VehicleModel[]> {
    return this.vehicleModel.find({
      $or: [{ owner: userId }, { driver: userId }],
    });
  }

  public async findById(vehicleId: string): Promise<VehicleModel> {
    return this.vehicleModel.findById(vehicleId);
  }

  public async create(userId: string, dto: CreateVehicleDto): Promise<VehicleModel> {
    const vehicle: VehicleModel = await this.vehicleModel.create({
      ...dto,
      owner: userId,
    });

    await this.eventDispatcher.dispatch(VEHICLE_REGISTRATION_EVENT, vehicle, userId);

    return vehicle;
  }

  public async updatePricing(
    vehicle: VehicleModel,
    dto: VehiclePricingDto,
  ): Promise<VehicleInterface> {
    return this.vehicleModel.findByIdAndUpdate(vehicle._id, { pricing: dto }, { new: true });
  }

  public async update(vehicleId: string, dto: UpdateVehicleDto): Promise<VehicleModel> {
    return this.vehicleModel.findByIdAndUpdate(vehicleId, $.flatten(dto), {
      new: true,
    });
  }

  public async updateRecentLocation(
    vehicleId: string,
    dto: RecentLocationDto,
  ): Promise<VehicleModel> {
    return this.vehicleModel.findByIdAndUpdate(vehicleId, dto, { new: true });
  }

  public async updateDriver(vehicle: VehicleModel, driver: string): Promise<VehicleModel> {
    // TODO add invitation and invitation acceptance if the driver is not owner
    vehicle = await this.vehicleModel.findByIdAndUpdate(vehicle.id, { driver }, { new: true });
    await this.eventDispatcher.dispatch(VEHICLE_DRIVER_UPDATED, vehicle);

    return vehicle;
  }

  public async updateStatus(
    vehicle: VehicleModel,
    status: VehicleStatusEnum,
  ): Promise<VehicleModel> {
    return this.vehicleModel.findByIdAndUpdate(vehicle._id, { status }, { new: true });
  }

  public async delete(vehicle: VehicleModel): Promise<VehicleModel> {
    this.eventDispatcher.dispatch(VEHICLE_DELETED_EVENT, vehicle);

    return this.vehicleModel.findByIdAndDelete(vehicle.id);
  }

  public async populateVehiclesImages(
    vehicles: VehicleModel[],
  ): Promise<VehicleWithImagesInterface[]> {
    return Promise.all(vehicles.map(vehicle => this.populateVehicleImages(vehicle)));
  }

  public async populateVehicleImages(vehicle: VehicleModel): Promise<VehicleWithImagesInterface> {
    return {
      ...vehicle.toJSON(),
      images: await this.mediaService.getKeys(AWSContainerNameEnum.VehicleImage, vehicle._id),
    };
  }

  /**
   *
   * @param vehicle
   * @param distance  in meters
   *
   * @returns number in cents
   */
  public async getFare(vehicleId: string, distance: number): Promise<number> {
    const distanceInKm: number = distance / 1000;
    let fare: number = 0;
    let vehicle: VehicleModel;
    let pricing: Array<[number, number, string]>;
    try {
      vehicle = await this.vehicleModel.findById(vehicleId);
      pricing = vehicle.pricing.distance;
    } catch (err) {
      return fare;
    }

    return this.calculateFare(pricing, distanceInKm);
  }

  public calculateFare(pricing: Array<[number, number, string]>, distance): number {
    let fare: number = 0;

    for (let i: number = 0; i < pricing.length; i++) {
      if (i !== 0 && distance > pricing[i - 1][0]) {
        if (pricing[i - 1][2] === PriceByDistanceUnitEnum.Flat) {
          fare += pricing[i - 1][1];
        } else if (pricing[i - 1][2] === PriceByDistanceUnitEnum.PerKm) {
          const dist: number = Math.min(
            pricing[i][0] - pricing[i - 1][0],
            distance - pricing[i - 1][0],
          );
          fare += dist * pricing[i - 1][1];
        }
      }
    }
    const plast: [number, number, string] = pricing[pricing.length - 1];
    if (distance > plast[0]) {
      if (plast[2] === PriceByDistanceUnitEnum.Flat) {
        fare += plast[1];
      } else if (plast[2] === PriceByDistanceUnitEnum.PerKm) {
        const dist: number = distance - plast[0];
        fare += dist * plast[1];
      }
    }

    return fare;
  }

  public async searchRecentlyUpdatedNearbyVehicles(
    dto: VehicleSearchDto,
  ): Promise<VehicelDistanceInterface[]> {
    const currentTime: Date = new Date();

    const lastOnlineThresholdTime: Date = new Date(
      currentTime.setHours(currentTime.getHours() - ONLINE_THRESHOLD_HOURS),
    );

    return this.vehicleModel.aggregate([
      {
        $geoNear: {
          distanceField: 'distance',
          near: dto.startPoint,
          query: {
            updatedAt: {
              $gt: lastOnlineThresholdTime,
            },
            vehicleType: dto.vehicleType,
          },
        },
      },
      {
        $sort: { distance: 1 },
      },
      { $limit: 100 },
      {
        $project: {
          _id: true,
          distance: true,
        },
      },
    ]);
  }
}
