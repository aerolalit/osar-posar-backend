import { InternalServerErrorException } from '@nestjs/common';
import { GeoPointInterface, GeoPointValidatorFunction, JourneyInterface } from '../../../common';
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
  IsString,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class BookingRequestDto implements JourneyInterface {
  @ApiModelProperty({ description: 'The time at which vehicle should arrive' })
  @IsDate()
  @Type(() => Date)
  @MinDate(new Date())
  public startTime: Date;

  public endTime: Date;

  @ApiModelProperty()
  @Allow()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public startPoint: GeoPointInterface;

  @ApiModelProperty()
  @IsString()
  public startPointAddress: string;

  @ApiModelProperty({ description: 'Load time in Seconds. Default value 30 mins.' })
  @IsOptional()
  @IsNumber()
  @IsInt()
  public loadTime: number = 30 * 60;

  @ApiModelProperty({ description: 'Unload time in Seconds. Default value is 30mins.' })
  @IsOptional()
  @IsNumber()
  @IsInt()
  public unloadTime: number = 30 * 60;

  public journeyTime: number;

  public journeyDistance: number;

  @ApiModelPropertyOptional()
  @Allow()
  @IsOptional()
  @IsNotEmptyObject()
  @Transform(GeoPointValidatorFunction)
  public endPoint: GeoPointInterface;

  @ApiModelProperty()
  @IsString()
  public endPointAddress: string;

  public calcAndSetEndTime(): void {
    if (!this.startTime || !this.unloadTime || !this.loadTime || !this.journeyTime) {
      throw new InternalServerErrorException('Something Went wrong. Error code 1001');
    }
    this.endTime = new Date(
      this.startTime.getTime() + (this.loadTime + this.journeyTime + this.unloadTime) * 1000,
    );
  }
}
