import { Request, Response, NextFunction } from 'express'

// genel hata yakalama
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('HATA:', err)
  res.status(500).json({ error: 'sunucu hatasi' })
}
