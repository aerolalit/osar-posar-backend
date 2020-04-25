import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { VehicleTypeEnum, GeoSchema } from './../../../common';
import { AvailabilityTypeEnum } from './../enums';
import { VehicleSchemaName } from './../../vehicles/schemas';
import { UserSchemaName } from './../../users/schemas';

export const AvailabilityPoolSchemaName: string = 'availability-pool';

export const AvailabilityPoolSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  availability: {
    enum: Object.values(AvailabilityTypeEnum),
    required: true,
    type: String,
  },
  customer: { type: String, ref: UserSchemaName },
  driver: { type: String, ref: UserSchemaName },
  endTime: { type: Date, required: true },
  loc: { type: GeoSchema },
  owner: { type: String, ref: UserSchemaName, required: true },
  startTime: { type: Date, required: true },
  vehicle: { type: String, ref: VehicleSchemaName, required: true },
  vehicleType: {
    enum: Object.values(VehicleTypeEnum),
    required: true,
    type: String,
  },
})
  .index({ vehicleType: 1 })
  .index({ availability: 1 })
  .index({ startTime: 1 })
  .index({ endTime: 1 })
  .index({})
  .index({ location: '2dsphere' });

// TODO check other indexing oders as well
