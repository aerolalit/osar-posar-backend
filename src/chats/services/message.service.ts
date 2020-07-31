import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { MessageModel, ConversationModel } from '../models';
import { InjectModel } from '@nestjs/mongoose';
import { MessageSchemaName, ConversationSchemaName } from '../schemas';
import { MessageInterface } from '../interfaces';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(MessageSchemaName) private readonly messageModel: Model<MessageModel>,
    @InjectModel(ConversationSchemaName)
    private readonly conversationModel: Model<ConversationModel>,
  ) {}

  public async create(
    conversationId: string,
    text: string,
    senderId: string,
    system: boolean = false,
  ): Promise<MessageInterface> {
    const message = await this.messageModel.create({
      conversation: conversationId,
      text,
      sender: senderId,
      system,
    });
    if (system) {
      await this.conversationModel.findByIdAndUpdate(conversationId, {
        recentMessage: text,
        bookingStatus: text,
      });
    } else {
      await this.conversationModel.findByIdAndUpdate(conversationId, { recentMessage: text });
    }

    return message;
  }

  public async getMessages(
    conversationId: string,
    skip: number = 0,
    limit: number = 20,
  ): Promise<MessageModel[]> {
    return this.messageModel
      .find({ conversation: conversationId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);
  }
}
