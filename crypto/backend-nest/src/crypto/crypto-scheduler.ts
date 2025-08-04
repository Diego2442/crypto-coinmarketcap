import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { CryptoService } from './crypto.service';

@Injectable()
export class CryptoScheduler {
  constructor(private readonly cryptoService: CryptoService) {}

  @Cron('*/1 * * * *') // cada 5 minutos
  async handleCron() {
    await this.cryptoService.updateCryptos();
  }
}
