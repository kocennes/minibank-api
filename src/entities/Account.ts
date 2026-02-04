import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm'
import { User } from './User'
import { Transaction } from './Transaction'

@Entity()
export class Account {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  // bakiye
  @Column({ type: 'numeric', precision: 14, scale: 2, default: 0 })
  balance!: string

  @ManyToOne(() => User, (user) => user.accounts)
  owner!: User

  @OneToMany(() => Transaction, (tx) => tx.account)
  transactions!: Transaction[]

  // @Column()
  // currency!: string   // bunu sonra eklicem
}
