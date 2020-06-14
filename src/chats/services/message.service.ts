import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { MessageModel, ConversationModel } from '../models';
import { InjectModel } from '@nestjs/mongoose';
import { MessageSchemaName, ConversationSchemaName } from '../schemas';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(MessageSchemaName) private readonly messageModel: Model<MessageModel>,
    @InjectModel(ConversationSchemaName)
    private readonly conversationModel: Model<ConversationModel>,
  ) {}

  public async create(conversationId: string, message: string, senderId: string): Promise<void> {
    await this.messageModel.create({ conversation: conversationId, message, sender: senderId });
    this.conversationModel.findByIdAndUpdate(conversationId, { recentMessage: message }); // do not wait for this
  }

  public async getMessages(
    conversationId: string,
    skip: number = 0,
    limit: number = 20,
  ): Promise<MessageModel[]> {
    return this.messageModel
      .find({ conversation: conversationId })
      .limit(limit)
      .skip(skip);
  }
}
