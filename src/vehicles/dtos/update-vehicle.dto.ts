import { VehicleTypeEnum, GeoPointValidatorFunction, GeoPointInterface } from './../../../common';
import { VehicleMaxWeightDto } from './vehicle-max-weight.dto';
import { VehicleCapacityDto } from './vehicle-capacity.dto';
import { IsString, IsOptional, ValidateNested, IsEnum, Allow } from 'class-validator';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Type, Transform } from 'class-transformer';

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

  @ApiModelPropertyOptional()
  @IsOptional()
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

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public plateNumber: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsEnum(VehicleTypeEnum)
  public vehicleType: VehicleTypeEnum;

  @ApiModelPropertyOptional()
  @Allow()
  @Transform(GeoPointValidatorFunction)
  public parkingLoc: GeoPointInterface;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public parkingLocAddress: string;
}
