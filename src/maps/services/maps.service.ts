import { DEFAULT_DISTANCE, DEFAULT_DURATION } from './../constants';
import { ConfigService } from '@nestjs/config';
import { VehicleSearchDto } from './../../calendars/dtos/vehicle-search.dto';
import {
  Client,
  DistanceMatrixResponse,
  TravelMode,
  UnitSystem,
  TrafficModel,
  Status,
} from '@googlemaps/google-maps-services-js';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DistanceMatrixResponseData } from '@googlemaps/google-maps-services-js/dist/distance';
import { DistanceDurationInterface } from '../interfaces';

@Injectable()
export class MapsService {
  constructor(
    private readonly mapsClient: Client,
    private readonly configService: ConfigService,
  ) {}

  public async getDistanceDuration(
    dto: VehicleSearchDto,
  ): Promise<DistanceDurationInterface> {
    const distanceMatrixData: DistanceMatrixResponseData = await this.distanceMatrix(
      dto,
    );

    const distanceDuration: DistanceDurationInterface = {
      distance: DEFAULT_DISTANCE,
      duration: DEFAULT_DURATION,
    };

    if (
      distanceMatrixData &&
      distanceMatrixData.rows[0].elements[0].status === Status.OK
    ) {
      distanceDuration.duration =
        distanceMatrixData.rows[0].elements[0].duration_in_traffic.value;
      distanceDuration.distance =
        distanceMatrixData.rows[0].elements[0].distance.value;
    }

    return distanceDuration;
  }

  public async distanceMatrix(
    dto: VehicleSearchDto,
  ): Promise<DistanceMatrixResponseData> {
    const response: DistanceMatrixResponse = await this.mapsClient.distancematrix(
      {
        params: {
          departure_time: dto.startTime.setMilliseconds(0),
          destinations: [dto.endPoint.coordinates],
          key: this.configService.get<string>('GOOGLE_MAPS_API_KEY'),
          mode: TravelMode.driving,
          origins: [dto.startPoint.coordinates],
          traffic_model: TrafficModel.pessimistic,
          units: UnitSystem.metric,
        },
      },
    );
    if (response.status === 200) {
      return response.data;
    } else {
      throw new InternalServerErrorException();
    }
  }
}
