import { WeightUnitEnum } from './../../../common';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsNumber, IsEnum } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class VehicleMaxWeightDto {
  @ApiModelProperty()
  @Type(() => Number)
  @IsNumber()
  public value: number;

  @ApiModelProperty()
  @IsString()
  @IsEnum(WeightUnitEnum)
  public unit: WeightUnitEnum;
}
