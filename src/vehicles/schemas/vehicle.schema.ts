import { VehilePricingSchema } from './vehicle-pricing.schema';
import { GeoPointSchema } from './../../../common/schemas/geo-point.schema';
import { VehicleTypeEnum } from './../../../common/enums/vehicle-type.enum';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { UserSchemaName } from './../../users/schemas';
import { VehicleMaxWeightSchema } from './vehicle-max-weight.schema';
import { VehicleCapacitySchema } from './vehicle-capacity.schema';
import { VehicleStatusEnum } from '../enums';

export const VehicleSchemaName: string = 'vehicle';

export const VehicleSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    brand: { type: String },
    capacity: { type: VehicleCapacitySchema },
    driver: { type: String, ref: UserSchemaName },
    maxWeight: { type: VehicleMaxWeightSchema },
    modelNo: { type: String },
    name: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String },
    owner: { type: String, required: true, ref: UserSchemaName },
    parkingLoc: { type: GeoPointSchema },
    parkingLocAddress: { type: String },
    plateNumber: { type: String, required: true },
    pricing: VehilePricingSchema,
    recentLoc: { type: GeoPointSchema },
    vehicleType: {
      enum: Object.values(VehicleTypeEnum),
      required: true,
      type: String,
    },
    status: {
      type: String,
      default: VehicleStatusEnum.UnListed,
      enum: Object.values(VehicleStatusEnum),
    },
  },
  {
    timestamps: true,
  },
)
  .index({ parkingLoc: '2dsphere' })
  .index({ recentLoc: '2dsphere' })
  .index({ status: 1 });

VehicleSchema.methods.toJSON = function(): any {
  const obj: any = this.toObject();
  delete obj.updatedAt;

  return obj;
};
