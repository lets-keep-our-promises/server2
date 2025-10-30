import { Controller, Get, Post, Body, Patch, Param, ValidationPipe } from '@nestjs/common'
import { AmountService } from './amount.service'
import { CreateAmountDto } from './dto/create-amount.dto'
import { ApiResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ImprovementResponseDto } from './dto/improvement-response.dto'
import { Amount } from './entities/amount.entity'
import { UpdateAmountDto } from './dto/update-amount.dto'
import { CreateAmountResponseDto } from './dto/create-amount-response.dto'

@ApiTags('자세 유지 시간')
@Controller('amount')
export class AmountController {
  constructor(private readonly amountService: AmountService) {}

  @Post()
  @ApiOperation({ summary: '자세 데이터 생성' })
  @ApiResponse({ status: 201, description: '자세 데이터 생성 성공', type: CreateAmountResponseDto })
  async create(
    @Body(ValidationPipe) createAmountDto: CreateAmountDto
  ): Promise<CreateAmountResponseDto> {
    return this.amountService.create(createAmountDto)
  }

  @Get('improvement/:userId')
  @ApiOperation({ summary: '어제 대비 정상 자세 개선도 조회' })
  @ApiResponse({ status: 200, description: '개선도 조회 성공', type: ImprovementResponseDto })
  async getImprovement(@Param('userId') userId: number): Promise<ImprovementResponseDto> {
    return this.amountService.getImprovement(userId)
  }

  @Patch(':id')
  @ApiOperation({ summary: '자세 데이터 업데이트' })
  @ApiResponse({ status: 200, description: '자세 데이터 업데이트 성공', type: Amount })
  async update(
    @Param('id') id: number,
    @Body(ValidationPipe) updateAmountDto: UpdateAmountDto
  ): Promise<Amount> {
    return this.amountService.update(id, updateAmountDto)
  }
}
