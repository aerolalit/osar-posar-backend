import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCatDto } from './../dtos/create-cat.dto';
import { CatModel } from './../models';
import { CatSchemaName } from './../schemas';

@Injectable()
export class CatService {
  constructor(
    @InjectModel(CatSchemaName) private readonly catModel: Model<CatModel>,
  ) {}

  public async findAll(): Promise<CatModel[]> {
    return this.catModel.find({});
  }

  public async findByName(name: string): Promise<CatModel> {
    return this.catModel.findOne({ name });
  }

  public async findById(id: string): Promise<CatModel> {
    return this.catModel.findById(id);
  }

  public async deleteById(id: string): Promise<CatModel> {
    return this.catModel.findByIdAndDelete(id);
  }

  public async create(dto: CreateCatDto): Promise<CatModel> {
    return this.catModel.create(dto);
  }
}
