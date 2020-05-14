import { GeoCoordinateTypeEnum, VehicleTypeEnum } from '../../common';
import { VehicleModel, PriceByDistanceUnitEnum } from '../../src/vehicles';
import { BaseFixture } from '../cucumber-kit';
import { Model } from 'mongoose';

class VehicleFixture extends BaseFixture {
  public static vehicleId1: string = 'af8db29f-27a0-45a8-b394-56426efd998f';
  public async apply(): Promise<void> {
    const vehicleModel: Model<VehicleModel> = this.application.get('vehicleModel');

    await vehicleModel.create({
      _id: VehicleFixture.vehicleId1,
      name: 'Vehicle 1',
      owner: 'b5965f9d-5971-4b02-90eb-537a0a6e07c7',
      parkingLocation: {
        coordinates: [27.6894638, 85.2925134],
        type: GeoCoordinateTypeEnum.Point,
      },
      plateNumber: 'BA 2 KHA 5493',

      vehicleType: VehicleTypeEnum.Truck,
    });
  }
}
export = VehicleFixture;
