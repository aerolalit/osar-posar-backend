import { TransactionController } from './controllers';
import { TransactionSchema, TransactionSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionService } from './services';
import { Module } from '@nestjs/common';

@Module({
  controllers: [TransactionController],
  exports: [TransactionService],
  imports: [
    MongooseModule.forFeature([
      {
        name: TransactionSchemaName,
        schema: TransactionSchema,
      },
    ]),
  ],
  providers: [TransactionService],
})
export class TransactionModule {}
