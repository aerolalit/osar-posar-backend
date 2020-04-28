import { GeoCoordinateTypeEnum } from './../enums';
export interface GeoPointInterface {
  type: GeoCoordinateTypeEnum.Point;
  coordinates: [number, number];
}
