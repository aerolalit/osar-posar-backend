import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsNotEmpty } from 'class-validator';

export class LoginRequestDto {
  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public mobileNoOrEmail: string;

  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public plainPassword: string;
}
