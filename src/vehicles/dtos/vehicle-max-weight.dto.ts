import { WeightUnitEnum } from './../../../common';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsNumber, IsEnum } from 'class-validator';

export class VehicleMaxWeightDto {
  @ApiModelProperty()
  @IsNumber()
  public value: number;

  @ApiModelProperty()
  @IsString()
  @IsEnum(WeightUnitEnum)
  public unit: WeightUnitEnum;
}
