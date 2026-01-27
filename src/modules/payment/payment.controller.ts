import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentDTO } from './dto/payment.dto';
import { Sale } from './entities/sale.entity';

@Controller('/payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  async create(@Body() paymentDto: PaymentDTO): Promise<Sale> {
    return await this.paymentService.processPayment(paymentDto);
  }
}
