import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm'
import { Account } from './Account'

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ unique: true })
  username!: string

  @Column()
  password!: string

  // admin veya user olabilir
  @Column({ default: 'user' })
  role!: string

  @OneToMany(() => Account, (account) => account.owner)
  accounts!: Account[]

  // TODO: email alani ekle
}
