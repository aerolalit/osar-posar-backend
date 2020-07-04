import { LengthUnitEnum } from './../../../common';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsNumber, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export class VehicleCapacityDto {
  @ApiModelProperty()
  @Type(() => Number)
  @IsNumber()
  public height: number;

  @ApiModelProperty()
  @Type(() => Number)
  @IsNumber()
  public length: number;

  @ApiModelProperty()
  @IsEnum(LengthUnitEnum)
  public unit: LengthUnitEnum;

  @ApiModelProperty()
  @Type(() => Number)
  @IsNumber()
  public width: number;
}
