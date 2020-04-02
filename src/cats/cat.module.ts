import { CatService } from './services/cat.service';
import { CatContoller } from './controllers/cat.controller';
import { CatSchemaName, CatSchema } from './schemas/cat.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  controllers: [
    CatContoller,
  ],
  imports: [
    MongooseModule.forFeature([
      {
        name: CatSchemaName,
        schema: CatSchema,
      }
    ])
  ],
  providers: [
    CatService
  ]
})
export class CatModule{}
