import { VehicleMaxWeightDto } from './vehicle-max-weight.dto';
import { VehicleCapacityDto } from './vehicle-capacity.dto';
import { IsString, IsOptional, ValidateNested } from 'class-validator';
import {
  ApiModelPropertyOptional,
  ApiModelProperty,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Type } from 'class-transformer';

export class UpdateVehicleDto {
  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public brand: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @ValidateNested()
  @Type(() => VehicleCapacityDto)
  public capacity: VehicleCapacityDto;

  @ApiModelPropertyOptional()
  @IsOptional()
  @ValidateNested()
  @Type(() => VehicleMaxWeightDto)
  public maxWeight: VehicleMaxWeightDto;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public modelNo: string;

  @ApiModelProperty()
  @IsOptional()
  @IsString()
  public name: string;

  @ApiModelProperty()
  @IsOptional()
  @IsString()
  public plateNumber: string;
}
