import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsNotEmpty } from 'class-validator';

export class MessageDto {
  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public message: string;
}
