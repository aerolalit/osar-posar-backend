import { Transform } from 'class-transformer';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Allow, IsNotEmptyObject, IsOptional, IsString } from 'class-validator';
import { GeoPointInterface, GeoPointValidatorFunction } from '../../../common';

export class RecentLocationDto {
  @ApiModelProperty()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public recentLoc: GeoPointInterface;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public parkingLocAddress: string;
}
