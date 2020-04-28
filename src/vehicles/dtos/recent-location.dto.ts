import { Transform } from 'class-transformer';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Allow } from 'class-validator';
import { GeoPointInterface, GeoPointValidatorFunction } from '../../../common';

export class RecentLocationDto {
  @ApiModelPropertyOptional()
  @Allow()
  @Transform(GeoPointValidatorFunction)
  public recentLoc: GeoPointInterface;
}
