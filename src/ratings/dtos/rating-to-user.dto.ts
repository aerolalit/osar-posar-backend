import { RatingDto } from './rating.dto';
import { IsNumber, Min, Max } from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class RatingToUserDto extends RatingDto {
  @ApiModelProperty()
  @IsNumber()
  @Min(1)
  @Max(5)
  public overallStar: number;
}
