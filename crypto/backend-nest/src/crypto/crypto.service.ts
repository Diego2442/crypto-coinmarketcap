import { Injectable, forwardRef, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Crypto } from './entities/crypto.entity';
import { Repository } from 'typeorm';
import { CryptoHistory } from './entities/cryptohistory.entity';
import { CryptoGateway } from './crypto.gateway';
import axios from 'axios';
import { CryptoUpdateDTO } from './dto/crypto-update.dto';

@Injectable()
export class CryptoService {
    private readonly apiKey: string;

    constructor(
        private readonly configService: ConfigService,
        @InjectRepository(Crypto) private cryptoRepo: Repository<Crypto>,
        @InjectRepository(CryptoHistory) private historyRepo: Repository<CryptoHistory>,
        @Inject(forwardRef(() => CryptoGateway)) private cryptoGateway: CryptoGateway,
    ) {
        this.apiKey = this.configService.get<string>('X-CMC_PRO_API_KEY')!;
    }


    async updateCryptos(): Promise<CryptoUpdateDTO[]> {
        try {
            // 1. Obtener datos del listado principal
            const response = await axios.get(`${this.configService.get('API_CMC')}/cryptocurrency/listings/latest`, {
                params: {
                    limit: 4000,
                    start: 1,
                    convert: 'USD'
                },
                headers: { 'X-CMC_PRO_API_KEY': this.apiKey }
            });

            const listings = response.data.data;
            const formattedData: CryptoUpdateDTO[] = [];

            // 2. Obtener cryptos existentes
            const existingCryptos = await this.cryptoRepo.find({
                select: ['id', 'cmcId', 'name', 'symbol', 'slug', 'logoUrl', 'description']
            });
            const cryptoMap = new Map<number, Crypto>(existingCryptos.map(c => [c.cmcId, c]));

            // 3. Definir estructura para el historial
            interface HistoryRecord {
                crypto: Crypto; // Mantenemos la relación completa
                priceUsd: number;
                volume_24h: number;
                volume_change_24h: number;
                percent_change_1h: number;
                percent_change_24h: number;
                percent_change_7d: number;
                percent_change_30d: number;
                percent_change_60d: number;
                percent_change_90d: number;
            }

            // 4. Preparar operaciones
            const historyRecords: HistoryRecord[] = [];
            const newCryptos: Crypto[] = [];

            // 5. Procesar cada moneda
            for (const coin of listings) {
                const cmcId = coin.id;
                const quote = coin.quote.USD;
                let crypto = cryptoMap.get(cmcId);

                // Si la crypto no existe, la creamos
                if (!crypto) {
                    try {
                        const infoResponse = await axios.get(`${this.configService.get('API_CMC')}/cryptocurrency/info`, {
                            params: { id: cmcId },
                            headers: { 'X-CMC_PRO_API_KEY': this.apiKey }
                        });

                        const metadata = infoResponse.data.data[cmcId];
                        crypto = this.cryptoRepo.create({
                            cmcId,
                            name: metadata.name,
                            symbol: metadata.symbol,
                            slug: metadata.slug,
                            logoUrl: metadata.logo || `https://s2.coinmarketcap.com/static/img/coins/64x64/${cmcId}.png`,
                            description: metadata.description || '',
                        });
                        newCryptos.push(crypto);
                        cryptoMap.set(cmcId, crypto);
                    } catch (error) {
                        console.error(`Error obteniendo metadata para crypto ${cmcId}:`, error.message);
                        continue;
                    }
                }

                // Siempre añadimos al historial, sin importar si es nueva o existente
                historyRecords.push({
                    crypto, // TypeORM manejará la relación automáticamente
                    priceUsd: quote.price,
                    volume_24h: quote.volume_24h,
                    volume_change_24h: quote.volume_change_24h,
                    percent_change_1h: quote.percent_change_1h,
                    percent_change_24h: quote.percent_change_24h,
                    percent_change_7d: quote.percent_change_7d,
                    percent_change_30d: quote.percent_change_30d,
                    percent_change_60d: quote.percent_change_60d,
                    percent_change_90d: quote.percent_change_90d,
                });

                // Datos para el frontend (usamos ID temporal para nuevas cryptos)
                formattedData.push({
                    id: crypto.id || -1, // Temporal para nuevas
                    cmcId,
                    name: crypto.name,
                    symbol: crypto.symbol,
                    slug: crypto.slug,
                    logoUrl: crypto.logoUrl,
                    priceHistory: {
                        priceUsd: quote.price,
                        volume_24h: quote.volume_24h,
                        volume_change_24h: quote.volume_change_24h,
                        percent_change_1h: quote.percent_change_1h,
                        percent_change_24h: quote.percent_change_24h,
                        percent_change_7d: quote.percent_change_7d,
                        percent_change_30d: quote.percent_change_30d,
                        percent_change_60d: quote.percent_change_60d,
                        percent_change_90d: quote.percent_change_90d,
                    },
                });
            }

            // 6. Ejecutar operaciones en el orden correcto
            if (newCryptos.length > 0) {
                // Guardar nuevas cryptos primero para obtener sus IDs
                const savedCryptos = await this.cryptoRepo.save(newCryptos);

                // Actualizar los IDs en formattedData
                savedCryptos.forEach(savedCrypto => {
                    const item = formattedData.find(d => d.cmcId === savedCrypto.cmcId);
                    if (item) item.id = savedCrypto.id;
                });
            }

            // Guardar todos los registros históricos (TypeORM manejará las relaciones)
            if (historyRecords.length > 0) {
                await this.historyRepo.save(historyRecords.map(record => ({
                    crypto: record.crypto,
                    priceUsd: record.priceUsd,
                    volume_24h: record.volume_24h,
                    volume_change_24h: record.volume_change_24h,
                    percent_change_1h: record.percent_change_1h,
                    percent_change_24h: record.percent_change_24h,
                    percent_change_7d: record.percent_change_7d,
                    percent_change_30d: record.percent_change_30d,
                    percent_change_60d: record.percent_change_60d,
                    percent_change_90d: record.percent_change_90d,
                })));
            }

            // 7. Enviar actualización
            this.cryptoGateway.sendCryptoUpdate(formattedData);
            return formattedData;
        } catch (error) {
            console.error('Error actualizando cryptos:', error.message);
            throw error;
        }
    }


    async emitLatestCryptoData(): Promise<CryptoUpdateDTO[]> {
        try {
            const cryptos = await this.cryptoRepo.find({
                relations: ['histories'],
                take: 4000,
                /* order: {
                    id: 'ASC'
                } */
            });

            return cryptos.map(crypto => {
                // Ordenar historiales por fecha descendente manualmente
                const sortedHistories = [...(crypto.histories || [])].sort((a, b) =>
                    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
                );

                const latestHistory = sortedHistories.length > 0 ? sortedHistories[0] : null;

        
                const getValue = (value: any): number => {
                    if (value === null || value === undefined) return 0;
                    const num = Number(value);
                    return isNaN(num) ? 0 : num;
                };

                return {
                    id: crypto.id,
                    cmcId: crypto.cmcId,
                    name: crypto.name,
                    symbol: crypto.symbol,
                    slug: crypto.slug,
                    logoUrl: crypto.logoUrl,
                    priceHistory: {
                        priceUsd: getValue(latestHistory?.priceUsd),
                        volume_24h: getValue(latestHistory?.volume_24h),
                        volume_change_24h: getValue(latestHistory?.volume_change_24h),
                        percent_change_1h: getValue(latestHistory?.percent_change_1h),
                        percent_change_24h: getValue(latestHistory?.percent_change_24h),
                        percent_change_7d: getValue(latestHistory?.percent_change_7d),
                        percent_change_30d: getValue(latestHistory?.percent_change_30d),
                        percent_change_60d: getValue(latestHistory?.percent_change_60d),
                        percent_change_90d: getValue(latestHistory?.percent_change_90d),
                    }
                };
            });
        } catch (error) {
            console.error('Error obteniendo datos:', error.message);
            return [];
        }
    }

     async obtainPriceById(id: number): Promise<Array<{ price: number, timestamp: Date }>> {
        try {
            const histories = await this.historyRepo.find({
                where: {crypto: {id}},
                order: {timestamp: 'DESC'},
                take: 4000
            })

            return histories.map((history) => ({
                price: Number(history.priceUsd),
                timestamp: history.timestamp
            }))
        } catch (error) {
            console.log(`Error obteniendo el historial`, error)
            return []
        }
    } 


    private async createCrypto(cmcId: number): Promise<Crypto> {
        const infoResponse = await axios.get(
            `${this.configService.get('API_CMC')}/cryptocurrency/info`,
            {
                params: { id: cmcId },
                headers: { 'X-CMC_PRO_API_KEY': this.apiKey }
            }
        );

        const infoData = infoResponse.data.data[cmcId];
        const newCrypto = this.cryptoRepo.create({
            cmcId,
            name: infoData.name,
            slug: infoData.slug,
            symbol: infoData.symbol,
            description: infoData.description,
            logoUrl: infoData.logo,
        });

        return this.cryptoRepo.save(newCrypto);
    }
}