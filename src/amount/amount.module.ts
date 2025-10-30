/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AmountService } from './amount.service';
import { AmountController } from './amount.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Amount } from './entities/amount.entity';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Amount, User])],
  controllers: [AmountController],
  providers: [AmountService],
})
export class AmountModule {}
