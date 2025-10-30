import { PartialType } from '@nestjs/swagger'
import { CreateAmountDto } from './create-amount.dto'
import { ApiProperty } from '@nestjs/swagger'
import { IsOptional, IsString, Matches } from 'class-validator'

export class UpdateAmountDto extends PartialType(CreateAmountDto) {
  @ApiProperty({
    description: '정상 자세 유지시간 (HH:mm:ss)',
    example: '00:01:30',
    required: false
  })
  @IsString()
  @IsOptional()
  @Matches(/^([0-1]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
    message: '잘못된 형식입니다. (올바른 형식: 00:01:30)',
    each: true
  })
  goodPosture?: string

  @ApiProperty({
    description: '비정상 자세 유지시간 (HH:mm:ss)',
    example: '00:02:00',
    required: false
  })
  @IsString()
  @IsOptional()
  @Matches(/^([0-1]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
    message: '잘못된 형식입니다. (올바른 형식: 00:01:30)',
    each: true
  })
  badPosture?: string
}
