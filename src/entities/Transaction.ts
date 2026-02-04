import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm'
import { Account } from './Account'

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  amount!: string

  // transfer_in, transfer_out, deposit, withdraw
  @Column()
  type!: string

  @ManyToOne(() => Account, (account) => account.transactions)
  account!: Account

  @CreateDateColumn()
  createdAt!: Date

  // description alani lazim olabilir
}
