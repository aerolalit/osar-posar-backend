import { VehiclePricingInterface } from './vehicle-pricing.interface';
import { UserInterface } from './../../users/interfaces';
import {
  LengthUnitEnum,
  WeightUnitEnum,
  VehicleTypeEnum,
  GeoPointInterface,
} from './../../../common';

export interface VehicleInterface {
  brand?: string;
  capacity?: VehicleCapacityInterface;
  driver: string | UserInterface;
  maxWeight?: VehicleMaxWeightInterface;
  modelNo?: string;
  name: string;
  owner: string | UserInterface;
  parkingLoc: GeoPointInterface;
  plateNumber: string;
  pricing: VehiclePricingInterface;
  recentLoc: GeoPointInterface;
  vehicleType: VehicleTypeEnum;
}

interface VehicleCapacityInterface {
  height: string;
  length: string;
  unit: LengthUnitEnum;
  width: string;
}

interface VehicleMaxWeightInterface {
  value: string; // TODO make it number
  unit: WeightUnitEnum;
}
