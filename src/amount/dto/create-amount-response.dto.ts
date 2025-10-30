import { ApiProperty } from '@nestjs/swagger'
import { IsString, IsNumber, IsDate } from 'class-validator'

export class CreateAmountResponseDto {
  @ApiProperty({ description: '기본키', example: 1 })
  @IsNumber()
  id: number

  @ApiProperty({
    description: '정상 자세 유지시간 (HH:mm:ss)',
    example: '00:01:30',
    required: false
  })
  @IsString()
  goodPosture: string | null

  @ApiProperty({
    description: '비정상 자세 유지시간 (HH:mm:ss)',
    example: '00:02:00',
    required: false
  })
  @IsString()
  badPosture: string | null

  @ApiProperty({ description: '평균값 (정상 자세 비율, %)', example: '60' })
  @IsString()
  average: string

  @ApiProperty({ description: '데이터 생성 시간', example: '2024-10-16T12:00:00Z' })
  @IsDate()
  createdAt: Date

  @ApiProperty({ description: '데이터 수정 시간', example: '2024-10-16T12:00:00Z' })
  @IsDate()
  updatedAt: Date | null

  @ApiProperty({ description: '사용자 ID', example: 1 })
  @IsNumber()
  userId: number
}
