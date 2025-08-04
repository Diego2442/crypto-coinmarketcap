import { Controller, Get, Param } from '@nestjs/common';
import { CryptoService } from './crypto.service';
import { IdValidationPipe } from 'src/common/pipes/id-validation-pipe';

@Controller('crypto')
export class CryptoController {
    constructor(
        private readonly cryptoService: CryptoService
    ){}

    @Get(':id')
    findPrices(@Param('id', IdValidationPipe) id: string){
        return this.cryptoService.obtainPriceById(+id)
    }

}
