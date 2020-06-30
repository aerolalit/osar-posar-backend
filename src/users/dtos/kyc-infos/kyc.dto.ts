import { ValidateNested } from 'class-validator';
import { PersonalInfoCreateDto } from './personal-info-create.dto';
import { Type } from 'class-transformer';
import { AddressInfoCreateDto } from './address-info-create.dto';
import { IdentityInfoCreateDto } from './identity-info-create.dto';
import { FamilyInfoCreateDto } from './family-info-create.dto';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class KycDto {
  @ApiModelProperty()
  @ValidateNested()
  @Type(() => PersonalInfoCreateDto)
  public personalInfo: PersonalInfoCreateDto;

  @ApiModelProperty()
  @ValidateNested()
  @Type(() => AddressInfoCreateDto)
  public addressInfo: AddressInfoCreateDto;

  @ApiModelProperty()
  @ValidateNested()
  @Type(() => IdentityInfoCreateDto)
  public identityInfo: IdentityInfoCreateDto;

  @ApiModelProperty()
  @ValidateNested()
  @Type(() => FamilyInfoCreateDto)
  public familyInfo: FamilyInfoCreateDto;
}
