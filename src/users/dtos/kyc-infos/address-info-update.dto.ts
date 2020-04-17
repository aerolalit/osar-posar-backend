import { AddressInfoInterface } from './../../interfaces';
import { IsString, IsNumber, IsOptional } from 'class-validator';
import { Optional } from '@nestjs/common';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class AddressInfoUpdateDto implements AddressInfoInterface {
  @ApiModelPropertyOptional()
  @IsString()
  @Optional()
  public country: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public district: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public vdc: string;

  @ApiModelPropertyOptional()
  @IsNumber()
  @IsOptional()
  public ward: number;
}
