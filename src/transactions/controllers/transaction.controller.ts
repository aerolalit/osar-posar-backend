import { JwtAuthGuard } from './../../auth/guards/jwt-auth.guard';
import { UserTokenInterface } from './../../auth';
import { TransactionService } from './../services';
import { AbstractController, Roles, RolesEnum } from './../../../lib';
import { ApiTags } from '@nestjs/swagger';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { TransactionModel } from '../models';
import { User } from '../../auth/decorator';

@ApiTags('Transactions')
@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionController extends AbstractController {
  constructor(private readonly transactionService: TransactionService) {
    super();
  }

  @Get('as-customer')
  @Roles(RolesEnum.user)
  public async getCustomersTransactions(
    @User() userToken: UserTokenInterface,
  ): Promise<TransactionModel[]> {
    return this.transactionService.getCustomerTransactions(userToken.id);
  }

  @Get('as-owner')
  @Roles(RolesEnum.user)
  public async getOwnerTransactions(
    @User() userToken: UserTokenInterface,
  ): Promise<TransactionModel[]> {
    return this.transactionService.getOwnerTransactions(userToken.id);
  }
}
