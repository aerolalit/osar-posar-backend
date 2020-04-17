import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  MaxLength,
  NotContains,
  IsOptional,
  IsDate,
  IsPhoneNumber,
  MinDate,
  MaxDate,
} from 'class-validator';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { Type } from 'class-transformer';

export class RegisterUserDto {
  @ApiModelProperty()
  @IsDate()
  @Type((): any => Date)
  @MinDate(new Date('1950-01-01'))
  @MaxDate(new Date('2005-01-01'))
  public dob: Date;

  @ApiModelPropertyOptional()
  @IsEmail()
  @IsOptional()
  public email: string;

  @ApiModelProperty()
  @IsPhoneNumber(null)
  public mobileNumber: string;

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
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  @NotContains(' ', { message: 'password should not contain blank space' })
  public password: string;
}
