import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { VehicleTypeEnum } from './../../../common';
import { AvailabilityTypeEnum } from './../enums';
import { VehicleSchemaName } from './../../vehicles/schemas';
import { UserSchemaName } from './../../users/schemas';
import { GeoSchema } from './geo-shema.schema';

export const AvailabilityPoolSchemaName: string = 'availability-pool';

export const AvailabilityPoolSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  availability: {
    enum: Object.values(AvailabilityTypeEnum),
    required: true,
    type: String,
  },
  driver: { type: String, ref: UserSchemaName, required: true },
  endTime: { type: Date, required: true },
  location: { type: GeoSchema, required: true },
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
