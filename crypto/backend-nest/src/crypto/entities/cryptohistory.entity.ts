import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Crypto } from './crypto.entity';


@Entity()
export class CryptoHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Crypto, (crypto) => crypto.histories, {
    onDelete: 'CASCADE', 
    orphanedRowAction: 'delete'
  })
  crypto: Crypto;

  @Column('decimal', { precision: 30, scale: 15 })
  priceUsd: number;

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  volume_24h: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  volume_change_24h: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_1h: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_24h: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_7d: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_30d: number

  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_60d: number
  
  @Column('decimal', { precision: 30, scale: 15, nullable: true})  
  percent_change_90d: number


  @CreateDateColumn()
  timestamp: Date;
}
