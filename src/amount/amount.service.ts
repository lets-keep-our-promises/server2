import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Amount } from './entities/amount.entity'
import { User } from '../user/entities/user.entity'
import { CreateAmountDto } from './dto/create-amount.dto'
import { UpdateAmountDto } from './dto/update-amount.dto'
import { ImprovementResponseDto } from './dto/improvement-response.dto'
import { CreateAmountResponseDto } from './dto/create-amount-response.dto'

@Injectable()
export class AmountService {
  constructor(
    @InjectRepository(Amount)
    private amountRepository: Repository<Amount>,
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  // Amount 데이터 생성
  async create(createAmountDto: CreateAmountDto): Promise<CreateAmountResponseDto> {
    const { goodPosture, badPosture, userId } = createAmountDto

    // 적어도 하나는 제공되어야 함
    if (!goodPosture && !badPosture) {
      throw new BadRequestException('At least one of goodPosture or badPosture must be provided')
    }

    // 사용자 조회
    const user = await this.userRepository.findOne({ where: { id: userId } })
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`)
    }

    // 오늘 데이터 존재 여부 확인
    const today = new Date().toISOString().split('T')[0]
    const existingAmount = await this.amountRepository
      .createQueryBuilder('amount')
      .where('amount.userId = :userId', { userId })
      .andWhere('DATE(amount.created_at) = :today', { today })
      .getOne()

    if (existingAmount) {
      throw new BadRequestException(
        'User already has posture data for today. Please update instead.'
      )
    }

    // 평균 계산 (정상 자세 비율)
    const goodSeconds = goodPosture ? this.timeToSeconds(goodPosture) : 0
    const badSeconds = badPosture ? this.timeToSeconds(badPosture) : 0
    const totalSeconds = goodSeconds + badSeconds
    const average = totalSeconds > 0 ? ((goodSeconds / totalSeconds) * 100).toFixed(2) : '0'

    const amount = this.amountRepository.create({
      goodPosture: goodPosture || null,
      badPosture: badPosture || null,
      average,
      user
    })

    const savedAmount = await this.amountRepository.save(amount)

    // CreateAmountResponseDto로 매핑
    return {
      id: savedAmount.id,
      goodPosture: savedAmount.goodPosture,
      badPosture: savedAmount.badPosture,
      average: savedAmount.average,
      createdAt: savedAmount.createdAt,
      updatedAt: savedAmount.updatedAt,
      userId: savedAmount.user.id
    }
  }

  // Amount 데이터 업데이트
  async update(id: number, updateAmountDto: UpdateAmountDto): Promise<Amount> {
    const { goodPosture, badPosture } = updateAmountDto

    if (!goodPosture && !badPosture) {
      throw new BadRequestException(
        'At least one of goodPosture or badPosture must be provided for update'
      )
    }

    const amount = await this.amountRepository.findOne({ where: { id } })
    if (!amount) {
      throw new NotFoundException(`Amount with  ID ${id} not found`)
    }

    // 업데이트 값 적용 (기존 값 유지)
    amount.goodPosture = goodPosture !== undefined ? goodPosture : amount.goodPosture
    amount.badPosture = badPosture !== undefined ? badPosture : amount.badPosture

    // 평균 재계산
    const goodSeconds = amount.goodPosture ? this.timeToSeconds(amount.goodPosture) : 0
    const badSeconds = amount.badPosture ? this.timeToSeconds(amount.badPosture) : 0
    const totalSeconds = goodSeconds + badSeconds
    amount.average = totalSeconds > 0 ? ((goodSeconds / totalSeconds) * 100).toFixed(2) : '0'

    return this.amountRepository.save(amount)
  }

  // 어제 대비 개선도 계산
  async getImprovement(userId: number): Promise<ImprovementResponseDto> {
    const today = new Date()
    const yesterday = new Date(today)
    const user = await this.userRepository.findOne({ where: { id: userId } })
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`)
    }
    yesterday.setDate(today.getDate() - 1)

    // 오늘의 데이터 조회
    const todayAmounts = await this.amountRepository
      .createQueryBuilder('amount')
      .where('amount.userId = :userId', { userId })
      .andWhere('DATE(amount.created_at) = :today', { today: today.toISOString().split('T')[0] })
      .getMany()

    // 어제의 데이터 조회
    const yesterdayAmounts = await this.amountRepository
      .createQueryBuilder('amount')
      .where('amount.userId = :userId', { userId })
      .andWhere('DATE(amount.created_at) = :yesterday', {
        yesterday: yesterday.toISOString().split('T')[0]
      })
      .getMany()

    // 정상 자세 시간 계산
    const todayGoodSeconds = todayAmounts.reduce(
      (sum, amount) => sum + (amount.goodPosture ? this.timeToSeconds(amount.goodPosture) : 0),
      0
    )
    const yesterdayGoodSeconds = yesterdayAmounts.reduce(
      (sum, amount) => sum + (amount.goodPosture ? this.timeToSeconds(amount.goodPosture) : 0),
      0
    )

    // 개선 퍼센트 계산
    let improvementPercentage = '0'
    if (yesterdayGoodSeconds > 0) {
      const percentageChange =
        ((todayGoodSeconds - yesterdayGoodSeconds) / yesterdayGoodSeconds) * 100
      improvementPercentage = percentageChange.toFixed(2)
    }

    return {
      improvementPercentage,
      todayGoodPosture: this.secondsToTime(todayGoodSeconds),
      yesterdayGoodPosture: this.secondsToTime(yesterdayGoodSeconds)
    }
  }

  // HH:mm:ss 형식을 초로 변환
  private timeToSeconds(time: string): number {
    const [hours, minutes, seconds] = time.split(':').map(Number)
    return hours * 3600 + minutes * 60 + seconds
  }

  // 초를 HH:mm:ss 형식으로 변환
  private secondsToTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    seconds %= 3600
    const minutes = Math.floor(seconds / 60)
    seconds = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`
  }
}
