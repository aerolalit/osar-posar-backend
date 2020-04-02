import { IsString, IsNumber, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
 
export class CreateCatDto {
  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public name: string;

  @ApiModelProperty()
  @IsNumber()
  @IsOptional()
  public passportNo: number;

  @ApiModelProperty()
  @IsString()
  @IsOptional()
  public nickName: string;
}
