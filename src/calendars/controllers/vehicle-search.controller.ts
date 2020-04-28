import { VehicleSearchResultInterface } from './../interfaces';
import { DistanceDurationInterface } from './../../maps/interfaces';
import { MapsService } from './../../maps/services';
import { VehicleSearchDto } from './../dtos';
import { RolesEnum } from './../../../lib/auth/enum';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleSearchService } from './../services';
import { AbstractController } from './../../../lib';
import { Controller, Post, UseGuards, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../lib';

@ApiTags('Search Available vehicles')
@Controller('search/vehicle')
@UseGuards(JwtAuthGuard)
export class VehicleSearchController extends AbstractController {
  constructor(
    private readonly vehicleSearchService: VehicleSearchService,
    private readonly mapsService: MapsService,
  ) {
    super();
  }

  @Post()
  @Roles(RolesEnum.user)
  public async searchAvailableVehicles(
    @Body() dto: VehicleSearchDto,
  ): Promise<VehicleSearchResultInterface[]> {
    dto.startTime = new Date(dto.startTime);
    if (!dto.endTime) {
      const distDur: DistanceDurationInterface = await this.mapsService.getDistanceDuration(
        dto,
      );
      dto.endTime = new Date(dto.startTime.getTime() + distDur.duration * 1000);
    }

    return this.vehicleSearchService.findAvailableVehicles(dto);
  }
}
