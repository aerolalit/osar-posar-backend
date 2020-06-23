import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ConversationService } from '../services';
import {
  User,
  AccessTokenPayload,
  UserTokenInterface,
  RolesEnum,
  Roles,
  JwtAuthGuard,
} from '../../../lib';

@Controller('conversations')
@ApiTags('Conversations')
@UseGuards(JwtAuthGuard)
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Get('as-customer')
  @Roles(RolesEnum.user)
  public async getCustomerConversations(@User() userToken: UserTokenInterface): Promise<any> {
    return this.conversationService.getCustomerConversations(userToken.id);
  }

  @Get('as-host')
  @Roles(RolesEnum.user)
  public async getDriverOrOwnerConversations(@User() userToken: AccessTokenPayload): Promise<any> {
    return this.conversationService.getOwnerOrDriverConversations(userToken.getAllVehicleIds());
  }
}
