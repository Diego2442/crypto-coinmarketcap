import { Module } from '@nestjs/common';
import { CryptoGateway } from './crypto.gateway';
import { CryptoService } from './crypto.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CryptoHistory } from './entities/cryptohistory.entity';
import { Crypto } from './entities/crypto.entity';
import { CryptoScheduler } from './crypto-scheduler';
import { CryptoController } from './crypto.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Crypto, CryptoHistory])
  ],
  providers: [CryptoService, CryptoGateway, CryptoScheduler],
  exports: [CryptoService],
  controllers: [CryptoController]
})
export class CryptoModule {}
