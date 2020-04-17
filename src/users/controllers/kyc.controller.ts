import { JwtAuthGuard } from './../../auth/guards';
import { KycPersonalInfoController } from './kyc-infos';
import { KycPersonalInfoService } from './../services';
import { Controller, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('kyc')
@Controller('user/kyc')
@UseGuards(JwtAuthGuard)
export class KycController extends KycPersonalInfoController {
  constructor(protected readonly kycService: KycPersonalInfoService) {
    super(kycService);
  }
}
