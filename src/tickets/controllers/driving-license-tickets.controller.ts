import { JwtAuthGuard } from './../../auth/guards/jwt-auth.guard';
import { AbstractController, Roles, RolesEnum } from './../../../lib';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { DrivingLicenseVerificationTicketService } from '../services';
import { TicketInterface } from '../interfaces';

@Controller('tickets/driving-licenses')
@ApiTags('Driving License Tickets')
@UseGuards(JwtAuthGuard)
@Roles(RolesEnum.admin) // TODO only for admins
export class DrivingLicenseTicketsController extends AbstractController {
  constructor(
    private readonly ticketService: DrivingLicenseVerificationTicketService,
  ) {
    super();
  }

  @Get()
  public async getAllTickets(): Promise<TicketInterface[]> {
    return this.ticketService.getAllTickets();
  }
}
