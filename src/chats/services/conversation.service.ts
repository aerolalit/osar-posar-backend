import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { ConversationModel, MessageModel } from '../models';
import { ConversationSchemaName, MessageSchemaName } from '../schemas';
import { ConversationResponseInterface } from '../interfaces';
import { VehicleService, VehicleModel } from 'src/vehicles';

@Injectable()
export class ConversationService {
  constructor(
    @InjectModel(ConversationSchemaName)
    private readonly conversationModel: Model<ConversationModel>,
    @InjectModel(MessageSchemaName) private readonly messageModel: Model<MessageModel>,
    private readonly vehicleService: VehicleService,
  ) {}

  public async create(
    vehicleId: string,
    ownerId: string,
    customerId: string,
  ): Promise<ConversationModel> {
    return this.conversationModel.create({
      vehicle: vehicleId,
      owner: ownerId,
      customer: customerId,
    });
  }

  public async getCustomerConversations(
    customerId: string,
    limit: number = 10,
    skip: number = 0,
  ): Promise<ConversationResponseInterface[]> {
    const conversations: ConversationResponseInterface[] = await this.conversationModel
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
    const conversations: ConversationResponseInterface[] = await this.conversationModel
      .find({
        vehicle: { $in: vehicleIds },
      })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit);

    return this.fillVehicleTitle(conversations);
  }

  private async fillVehicleTitle(
    conversations: ConversationResponseInterface[],
  ): Promise<ConversationResponseInterface[]> {
    const vehiclePromises: Promise<VehicleModel>[] = conversations.map(conversation =>
      this.vehicleService.findById(conversation._id),
    );

    const vehicles = await Promise.all(vehiclePromises);

    conversations.forEach(conversation => {
      conversation.vehicleTitle = vehicles.find(
        vehicle => vehicle._id === conversation.vehicle,
      ).name;
    });

    return conversations;
  }
}
