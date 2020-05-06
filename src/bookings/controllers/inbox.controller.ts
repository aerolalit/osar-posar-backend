import {
  JwtAuthGuard,
  AccessTokenPayload,
  UserTokenInterface,
} from './../../auth';
import { InboxService } from './../services';
import { RolesEnum } from './../../../lib/auth/enums/roles.enum';
import { AbstractController, Roles } from './../../../lib';
import { ApiTags } from '@nestjs/swagger';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { User } from '../../auth/decorator';
import { BookingModel } from '../models';

@Controller()
@ApiTags('Inbox')
@UseGuards(JwtAuthGuard)
export class InboxController extends AbstractController {
  constructor(private readonly inboxService: InboxService) {
    super();
  }

  @Get('inbox-as-user')
  @Roles(RolesEnum.user)
  public async getUserInbox(
    @User() userToken: UserTokenInterface,
  ): Promise<BookingModel[]> {
    return this.inboxService.getCustomerInbox(userToken.id);
  }

  @Get('inbox')
  @Roles(RolesEnum.driver, RolesEnum.owner)
  public getInbox(
    @User() userToken: AccessTokenPayload,
  ): Promise<BookingModel[]> {
    return this.inboxService.getInbox(userToken.getAllVehicleIds());
  }
}
