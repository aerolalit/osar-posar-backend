import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsOptional, IsString, IsEmail } from 'class-validator';

export class UpdateUserDto {
  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public firstName: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public lastName: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  @IsEmail()
  public email: string;
}
