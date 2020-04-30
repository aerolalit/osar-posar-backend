import { Transform } from 'class-transformer';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Allow, IsNotEmptyObject } from 'class-validator';
import { GeoPointInterface, GeoPointValidatorFunction } from '../../../common';

export class RecentLocationDto {
  @ApiModelProperty()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public recentLoc: GeoPointInterface;
}
