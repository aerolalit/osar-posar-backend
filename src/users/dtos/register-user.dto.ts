import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  MaxLength,
  Contains,
  NotContains,
} from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class RegisterUserDto {
  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public firstName: string;

  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public lastName: string;

  @ApiModelProperty()
  @IsString()
  @IsEmail()
  public email: string;

  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  @NotContains(' ', { message: 'password should not contain blank space' })
  public password: string;
}
