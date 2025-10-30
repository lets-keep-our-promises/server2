import { ApiProperty } from '@nestjs/swagger'

export class ImprovementResponseDto {
  @ApiProperty({ description: '정상 자세 개선 퍼센트 (%)', example: '10.5' })
  improvementPercentage: string

  @ApiProperty({ description: '오늘의 정상 자세 시간 (HH:mm:ss)', example: '00:01:30' })
  todayGoodPosture: string

  @ApiProperty({ description: '어제의 정상 자세 시간 (HH:mm:ss)', example: '00:01:20' })
  yesterdayGoodPosture: string
}
