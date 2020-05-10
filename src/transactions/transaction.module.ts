import { TransactionSchema, TransactionSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionService } from './services';
import { Module } from '@nestjs/common';

@Module({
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
