import { AppDataSource } from './data-source'
import { User } from './entities/User'
import { Account } from './entities/Account'
import bcrypt from 'bcrypt'

// ornek veriler ekle
async function seed() {
  await AppDataSource.initialize()
  console.log('db baglandi, seed basliyor...')

  const userRepo = AppDataSource.getRepository(User)
  const accRepo = AppDataSource.getRepository(Account)

  // admin kullanici
  const adminPw = await bcrypt.hash('admin123', 10)
  const admin = userRepo.create({ username: 'admin', password: adminPw, role: 'admin' })
  await userRepo.save(admin)

  // normal kullanicilar
  const pw = await bcrypt.hash('123456', 10)
  const enes = userRepo.create({ username: 'enes', password: pw, role: 'user' })
  const ahmet = userRepo.create({ username: 'ahmet', password: pw })
  await userRepo.save([enes, ahmet])

  // hesaplar olustur
  const hesap1 = accRepo.create({ balance: '1500.00', owner: enes })
  const hesap2 = accRepo.create({ balance: '3200.50', owner: ahmet })
  const hesap3 = accRepo.create({ balance: '10000.00', owner: admin })
  await accRepo.save([hesap1, hesap2, hesap3])

  console.log('seed tamamlandi!')
  console.log('kullanicilar: admin, enes, ahmet')
  process.exit(0)
}

seed().catch((e) => {
  console.log('seed hatasi:', e)
  process.exit(1)
})
