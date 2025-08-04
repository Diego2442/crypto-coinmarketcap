import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { CryptoService } from './crypto/crypto.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly cryptoService: CryptoService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('update')
  async triggerUpdate() {
    return this.cryptoService.updateCryptos();
  }

}
