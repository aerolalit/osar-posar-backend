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
  constructor(private readonly vehicleSearchService: VehicleSearchService) {
    super();
  }

  @Post()
  @Roles(RolesEnum.user)
  public async searchAvailableVehicles(
    @Body() dto: VehicleSearchDto,
  ): Promise<any[]> {
    return this.vehicleSearchService.findAvailableVehicles(dto);
  }
}
