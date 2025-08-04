export interface CryptoPriceHistoryDTO {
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

export interface CryptoUpdateDTO {
  id: number;
  cmcId: number;
  name: string;
  symbol: string;
  slug: string;
  logoUrl: string;
  priceHistory: CryptoPriceHistoryDTO;
}

export interface CryptoComplete {
  id: number;
  cmcId: number;
  name: string;
  symbol: string;
  slug: string;
  logoUrl: string;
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