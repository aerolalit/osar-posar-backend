import { VehicleSearchDto } from './../calendars/dtos/vehicle-search.dto';
import { MapsService } from './services/maps.service';
import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  Client,
  DistanceMatrixResponse,
  TravelMode,
  TravelRestriction,
  UnitSystem,
  TrafficModel,
} from '@googlemaps/google-maps-services-js';
import { DistanceMatrixResponseData } from '@googlemaps/google-maps-services-js/dist/distance';

@Controller('maps')
@ApiTags('maps')
export class MapsController {
  constructor(
    private readonly mapsClient: Client,
    private readonly mapsService: MapsService,
  ) {}

  @Post()
  public async test(@Body() dto: VehicleSearchDto) {
    return this.mapsService.distanceMatrix(dto);
  }
}
