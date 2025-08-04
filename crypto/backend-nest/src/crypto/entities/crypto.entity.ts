import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CryptoHistory } from './cryptohistory.entity';

@Entity()
export class Crypto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  cmcId: number;

  @Column()
  name: string;

  @Column()
  symbol: string;

  @Column('text')
  description: string;

  @Column()
  logoUrl: string;

  @Column({ unique: true })
  slug: string

  @OneToMany(() => CryptoHistory, (history) => history.crypto)
  histories: CryptoHistory[]; 
}
