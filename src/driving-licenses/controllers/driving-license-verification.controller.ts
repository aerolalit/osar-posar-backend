import { DrivingLicenseInterface } from './../interfaces';
import { VerifyDrivingLicenseDto } from './../dtos';
import { DrivingLicenseVerificationService } from './../services';
import { AbstractController, Roles, RolesEnum } from './../../../lib';
import { JwtAuthGuard } from './../../auth/guards';
import { Controller, UseGuards, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {} from '../../tickets/services';

@Controller('verifications')
@ApiTags('User Verifications')
@Roles(RolesEnum.admin)
@UseGuards(JwtAuthGuard) // TODO make it only accessible for site admins
export class DrivingLicenseVerificationController extends AbstractController {
  constructor(
    private readonly drivingLicenseVerificationService: DrivingLicenseVerificationService,
  ) {
    super();
  }

  @Post('driving-license')
  public async verifyDrivingLicense(
    @Body() dto: VerifyDrivingLicenseDto,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseVerificationService.verify(dto);
  }
}
