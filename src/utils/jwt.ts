import jwt from 'jsonwebtoken'

// jwt token olustur ve dogrula

const SECRET = process.env.JWT_SECRET || 'gizli_anahtar'

export function signToken(payload: any) {
  return jwt.sign(payload, SECRET, { expiresIn: '1d' })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET)
  } catch (e) {
    return null
  }
}
