import { Request, Response, NextFunction } from 'express'
import { AppDataSource } from '../data-source'
import { User } from '../entities/User'
import bcrypt from 'bcrypt'
import { signToken } from '../utils/jwt'

// kullanici kayit
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password, role } = req.body

    if (!username || !password) {
      return res.status(400).json({ error: 'kullanici adi ve sifre gerekli' })
    }

    const userRepo = AppDataSource.getRepository(User)

    // ayni isimde var mi kontrol et
    const existing = await userRepo.findOne({ where: { username } })
    if (existing) {
      return res.status(409).json({ error: 'bu kullanici adi alinmis' })
    }

    const hashedPw = await bcrypt.hash(password, 10)
    const user = userRepo.create({ username, password: hashedPw, role: role || 'user' })
    await userRepo.save(user)

    console.log('yeni kullanici olusturuldu: ' + username)

    res.status(201).json({ id: user.id, username: user.username, role: user.role })
  } catch (err) {
    console.log(err)
    next(err)
  }
}

// giris yap
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    var { username, password } = req.body
    if (!username || !password) return res.status(400).json({ error: 'username and password required' })

    const userRepo = AppDataSource.getRepository(User)
    const user = await userRepo.findOne({ where: { username } })

    if (!user) {
      return res.status(401).json({ error: 'kullanici bulunamadi' })
    }

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ error: 'sifre yanlis' })

    const token = signToken({ id: user.id, username: user.username, role: user.role })
    console.log('giris basarili: ' + username)
    res.json({ token })
  } catch (err) {
    console.log('login error:', err)
    res.status(500).json({ error: 'sunucu hatasi' })
  }
}
