import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class LoginRequestDto {
  @ApiModelProperty()
  @IsEmail()
  public email: string;

  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public plainPassword: string;
}
