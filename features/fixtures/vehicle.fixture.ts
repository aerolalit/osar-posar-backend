import { VehicleTypeEnum } from './../../common/enums/vehicle-type.enum';
import { GeoCoordinateTypeEnum } from './../../common/enums/geo-coordinate-type.enum';
import { VehicleModel, PriceByDistanceUnitEnum } from './../../src/vehicles';
import { BaseFixture } from '../cucumber-sdk';
import { Model } from 'mongoose';
import UserFixture from './users.fixture';

class VehicleFixture extends BaseFixture {
  public static vehicleId1: string = 'af8db29f-27a0-45a8-b394-56426efd998f';
  public async apply(): Promise<void> {
    const vehicleModel: Model<VehicleModel> = this.application.get('vehicleModel');

    await vehicleModel.create({
      _id: VehicleFixture.vehicleId1,
      name: 'Vehicle 1',
      owner: UserFixture.ownerUuid,
      parkingLocation: {
        coordinates: [27.6894638, 85.2925134],
        type: GeoCoordinateTypeEnum.Point,
      },
      plateNumber: 'BA 2 KHA 5493',
      pricing: [
        [0, 50000, PriceByDistanceUnitEnum.Flat],
        [5000, 5000, PriceByDistanceUnitEnum.PerKm],
      ],
      vehicleType: VehicleTypeEnum.Truck,
    });
  }
}
export = VehicleFixture;
