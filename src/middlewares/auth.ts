import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

// auth middleware - token kontrolu yapar
export interface AuthRequest extends Request {
  user?: any
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader) {
      return res.status(401).json({ error: 'token gerekli' })
    }

    const token = authHeader.split(' ')[1]
    // TODO: Bearer kontrolu ekle

    const secret = process.env.JWT_SECRET || 'gizli_anahtar'
    const decoded: any = jwt.verify(token, secret)

    req.user = decoded
    next()
  } catch (err) {
    console.log('auth hatasi:', err)
    res.status(401).json({ error: 'gecersiz token' })
  }
}
