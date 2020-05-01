import { GeoInterface } from './../../src/calendars';
import { GeoCoordinateTypeEnum } from './../enums';
export interface GeoPointInterface extends GeoInterface {
  type: GeoCoordinateTypeEnum.Point;
  coordinates: [number, number];
}
