import { AddressInfoInterface } from './../../interfaces';
import { IsString, IsNumber, IsOptional } from 'class-validator';
import { Optional } from '@nestjs/common';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Type } from 'class-transformer';

export class AddressInfoCreateDto implements AddressInfoInterface {
  @ApiModelPropertyOptional()
  @IsString()
  @Optional()
  public country?: string;

  @ApiModelProperty()
  @IsString()
  public district: string;

  @ApiModelProperty()
  @IsString()
  public vdc: string;

  @ApiModelPropertyOptional()
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  public ward?: number;
}
