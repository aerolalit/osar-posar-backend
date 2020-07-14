import { VehicleTypeEnum, GeoPointValidatorFunction, GeoPointInterface } from './../../../common';
import { VehicleMaxWeightDto } from './vehicle-max-weight.dto';
import { VehicleCapacityDto } from './vehicle-capacity.dto';
import {
  IsString,
  IsOptional,
  ValidateNested,
  IsEnum,
  Allow,
  IsNotEmptyObject,
} from 'class-validator';
import {
  ApiModelPropertyOptional,
  ApiModelProperty,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Type, Transform } from 'class-transformer';

export class CreateVehicleDto {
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
  @IsString()
  public name: string;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public subtitle?: string;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public description?: string;

  @ApiModelProperty()
  @IsString()
  public plateNumber: string;

  @ApiModelProperty()
  @IsEnum(VehicleTypeEnum)
  public vehicleType: VehicleTypeEnum;

  @ApiModelProperty()
  @Allow()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public parkingLoc: GeoPointInterface;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public parkingLocAddress: string;
}
