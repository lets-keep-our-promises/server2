/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common'
import { DataService } from './data.service'
import { DataController } from './data.controller'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Data } from './entities/data.entity'
import { UserModule } from 'src/user/user.module'

@Module({
  imports: [TypeOrmModule.forFeature([Data]), UserModule],
  controllers: [DataController],
  providers: [DataService]
})
export class DataModule {}
