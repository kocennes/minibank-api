import { Request, Response, NextFunction } from 'express'
import { AppDataSource } from '../data-source'
import { User } from '../entities/User'
import bcrypt from 'bcrypt'

// tum kullanicilari getir
export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userRepo = AppDataSource.getRepository(User)
    const users = await userRepo.find({ select: ['id', 'username', 'role'] })
    res.json(users)
  } catch (err) {
    next(err)
  }
}

// yeni kullanici olustur
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password, role } = req.body

    // TODO: bu kisim register ile neredeyse ayni, duzeltmem lazim
    const userRepo = AppDataSource.getRepository(User)
    const pw = await bcrypt.hash(password, 10)
    const user = userRepo.create({ username: username, password: pw, role: role || 'user' })
    const saved = await userRepo.save(user)

    res.status(201).json(saved)  // dikkat: sifre de donuyor burada
  } catch (err) {
    console.log('kullanici olusturma hatasi:', err)
    next(err)
  }
}

// id ile kullanici getir
export const getUserById = async (req: Request, res: Response) => {
  const userRepo = AppDataSource.getRepository(User)
  const user = await userRepo.findOne({ where: { id: req.params.id }, relations: ['accounts'] })
  if (!user) {
    return res.status(404).json({ error: 'kullanici bulunamadi' })
  }
  // sifre donmemeli ama simdilik boyle kalsin
  res.json(user)
}
