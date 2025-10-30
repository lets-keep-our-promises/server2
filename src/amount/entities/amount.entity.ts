/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger'
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'
import { IsDate, IsNotEmpty, IsString } from 'class-validator'
import { User } from 'src/user/entities/user.entity'

@Entity('amount')
export class Amount extends BaseEntity {
  @ApiProperty({ description: '기본키', example: 1 })
  @PrimaryGeneratedColumn({ name: 'amount_id' })
  public readonly id: number

  @ApiProperty({ description: '정상 자세 유지시간 (HH:mm:ss)', example: '00:01:30' })
  @Column({ name: 'good_posture', type: 'varchar', nullable: true })
  @IsString()
  @IsNotEmpty()
  public goodPosture: string

  @ApiProperty({ description: '비정상 자세 유지시간 (HH:mm:ss)', example: '00:02:00' })
  @Column({ name: 'bad_posture', type: 'varchar', nullable: true })
  @IsString()
  @IsNotEmpty()
  public badPosture: string

  @ApiProperty({ description: '평균값 (정상 자세 비율, %)', example: '60' })
  @Column({ name: 'average', type: 'varchar', nullable: false })
  @IsString()
  @IsNotEmpty()
  public average: string

  @ApiProperty({ description: '데이터 생성 시간', example: '2024-10-16T12:00:00Z' })
  @CreateDateColumn({ name: 'created_at', type: 'timestamp', nullable: false })
  @IsDate()
  public readonly createdAt: Date

  @ApiProperty({ description: '데이터 수정 시간', example: '2024-10-16T12:00:00Z' })
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', nullable: true, default: null })
  @IsDate()
  public readonly updatedAt: Date | null

  @ApiProperty({ description: '연결된 사용자', type: () => User })
  @ManyToOne(() => User, (user) => user.amounts, { onDelete: 'CASCADE', eager: false })
  public user: User
}
