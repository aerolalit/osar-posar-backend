import { LengthUnitEnum } from './../../../common';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsNumber, IsEnum } from 'class-validator';

export class VehicleCapacityDto {
  @ApiModelProperty()
  @IsNumber()
  public height: number;

  @ApiModelProperty()
  @IsNumber()
  public length: number;

  @ApiModelProperty()
  @IsEnum(LengthUnitEnum)
  public unit: LengthUnitEnum;

  @ApiModelProperty()
  @IsNumber()
  public width: number;
}
