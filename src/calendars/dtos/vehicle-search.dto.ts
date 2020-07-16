import { GeoPointInterface, GeoPointValidatorFunction, VehicleTypeEnum } from './../../../common';
import { Transform, Type } from 'class-transformer';
import { IsDate, IsEnum, Allow, IsNotEmptyObject, IsOptional, MinDate } from 'class-validator';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class VehicleSearchDto {
  @ApiModelProperty()
  @IsDate()
  @Type(() => Date)
  @MinDate(new Date())
  public startTime: Date;

  @ApiModelProperty()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  public endTime: Date;

  @ApiModelProperty()
  @IsOptional()
  @IsEnum(VehicleTypeEnum)
  public vehicleType: VehicleTypeEnum;

  @ApiModelProperty()
  @Allow()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public startPoint: GeoPointInterface;

  @ApiModelPropertyOptional()
  @Allow()
  @IsOptional()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public endPoint: GeoPointInterface;
}
