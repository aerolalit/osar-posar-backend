import { BadRequestException } from '@nestjs/common';
import { GeoPointInterface } from '../interfaces';
import { GeoCoordinateTypeEnum } from '../enums';
export const GeoPointValidatorFunction: any = (
  geoData: GeoPointInterface,
): GeoPointInterface => {
  if (geoData.type !== GeoCoordinateTypeEnum.Point) {
    throw new BadRequestException('"parkingLocation.type" should be "Point"');
  }
  if (!geoData.coordinates || geoData.coordinates.length !== 2) {
    throw new BadRequestException(
      '"parkingLocation.coordinates" should be array of lenght 2.',
    );
  }
  let lat: number;
  let lon: number;
  try {
    lon = Number(geoData.coordinates[0]);
    lat = Number(geoData.coordinates[1]);
  } catch (e) {
    throw new BadRequestException('latitude or longitude must be valid string');
  }

  if (lon < -180 || lon > 180) {
    throw new BadRequestException('longitude must be between -180 to 180');
  }
  if (lat < -90 || lat > 90) {
    throw new BadRequestException('latitude must be between -90 to 90');
  }

  return { type: GeoCoordinateTypeEnum.Point, coordinates: [lon, lat] };
};
