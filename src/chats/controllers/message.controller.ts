import { Controller, Post, UseGuards, Req, Body, Get } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { ApiTags } from '@nestjs/swagger';
import { MessageService } from '../services';
import {
  JwtAuthGuard,
  User,
  UserTokenInterface,
  AbstractController,
  ParamModel,
  RolesEnum,
  Roles,
} from '../../../lib';
import { MessageCreateVoter } from '../voters';
import { ConversationSchemaName } from '../schemas';
import { ConversationModel, MessageModel } from '../models';
import { MessageDto } from '../dtos/message.dto';
import { MessageInterface } from '../interfaces';

@Controller('messages')
@ApiTags('Messages')
@UseGuards(JwtAuthGuard)
export class MessageController extends AbstractController {
  constructor(private readonly messageService: MessageService) {
    super();
  }

  @Post(':conversationId')
  @Roles(RolesEnum.user)
  public async createMessage(
    @ParamModel(':conversationId', ConversationSchemaName) conversation: ConversationModel,
    @Body() dto: MessageDto,
    @Req() request: FastifyRequest,
    @User() userToken: UserTokenInterface,
  ): Promise<MessageInterface> {
    await this.denyAccessUnlessGranted(MessageCreateVoter.CREATE, conversation, request);

    return this.messageService.create(conversation._id, dto.text, userToken.id);
  }

  @Get(':conversationId')
  @Roles(RolesEnum.user)
  public async getMessages(
    @ParamModel(':conversationId', ConversationSchemaName) conversation: ConversationModel,
    @Req() request: FastifyRequest,
    @User() userToken: UserTokenInterface,
  ): Promise<MessageModel[]> {
    await this.denyAccessUnlessGranted(MessageCreateVoter.CREATE, conversation, request);

    return this.messageService.getMessages(conversation._id);
  }
}
