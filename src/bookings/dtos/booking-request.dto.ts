import { GeoPointInterface, GeoPointValidatorFunction } from '../../../common';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import {
  IsDate,
  MinDate,
  IsOptional,
  Allow,
  IsNotEmptyObject,
  IsNumber,
  IsInt,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class BookingRequestDto {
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
  @Allow()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public startPoint: GeoPointInterface;

  @ApiModelProperty()
  @IsNumber()
  @IsInt()
  public loadTime: number;

  @ApiModelProperty()
  @IsNumber()
  @IsInt()
  public unloadTime: number;

  @ApiModelProperty()
  @IsNumber()
  @IsInt()
  public journeyTime: number;

  @ApiModelPropertyOptional()
  @Allow()
  @IsOptional()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public endPoint: GeoPointInterface;
}
