import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model, FilterQuery } from 'mongoose';
import { ConversationModel, MessageModel } from '../models';
import { ConversationSchemaName, MessageSchemaName } from '../schemas';
import { ConversationResponseInterface } from '../interfaces';
import { VehicleService, VehicleModel } from '../../../src/vehicles';

@Injectable()
export class ConversationService {
  constructor(
    @InjectModel(ConversationSchemaName)
    private readonly conversationModel: Model<ConversationModel>,
    @InjectModel(MessageSchemaName) private readonly messageModel: Model<MessageModel>,
    private readonly vehicleService: VehicleService,
  ) {}

  public async findOne(
    vehicleId: string,
    ownerId: string,
    customerId: string,
  ): Promise<ConversationModel> {
    return this.conversationModel.findOne({
      vehicle: vehicleId,
      owner: ownerId,
      customer: customerId,
    });
  }

  public async queryOne(conditions: FilterQuery<ConversationModel>): Promise<ConversationModel> {
    return this.conversationModel.findOne(conditions);
  }

  public async updateRecentMessage(
    conversationId: string,
    dto: { recentMessage: string },
  ): Promise<ConversationModel> {
    return this.conversationModel.findByIdAndUpdate(conversationId, dto, { new: true });
  }

  public async create(
    vehicleId: string,
    ownerId: string,
    customerId: string,
  ): Promise<ConversationModel> {
    return this.conversationModel.create({
      vehicle: vehicleId,
      owner: ownerId,
      customer: customerId,
      recentMessage: ' ',
    });
  }

  public async getCustomerConversations(
    customerId: string,
    limit: number = 10,
    skip: number = 0,
  ): Promise<ConversationResponseInterface[]> {
    const conversations: ConversationModel[] = await this.conversationModel
      .find({ customer: customerId })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit);

    return this.fillVehicleTitle(conversations);
  }

  public async getOwnerOrDriverConversations(
    vehicleIds: string[],
    limit: number = 10,
    skip: number = 0,
  ): Promise<any> {
    const conversations: ConversationModel[] = await this.conversationModel
      .find({
        vehicle: { $in: vehicleIds },
      })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit);

    return this.fillVehicleTitle(conversations);
  }

  private async fillVehicleTitle(
    conversations: ConversationModel[],
  ): Promise<ConversationResponseInterface[]> {
    const vehiclePromises: Promise<VehicleModel>[] = conversations.map(conversation =>
      this.vehicleService.findById(conversation.vehicle),
    );

    const vehicles = await Promise.all(vehiclePromises);

    const conversationResponses: ConversationResponseInterface[] = conversations.map(conversation =>
      conversation.toJSON(),
    );

    return conversationResponses.map(_conversation => {
      return {
        ..._conversation,
        vehicleTitle: vehicles.find(vehicle => vehicle._id === _conversation.vehicle).name,
      };
    });
  }
}
