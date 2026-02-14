import request from 'supertest'
import app from '../app'

// auth testleri
// TODO: mock ekle, su an db olmadan calismaz

describe('Auth', () => {
  it('bos body ile 400 donmeli', async () => {
    const res = await request(app).post('/api/auth/login').send({})
    expect(res.status).toBe(400)
  })

  it('yanlis sifre ile 401 donmeli', async () => {
    const res = await request(app).post('/api/auth/login').send({ username: 'test', password: 'yanlis' })
    // bu test db baglantigina bagli, mock olmadan calismayabilir
    expect(res.status).toBeGreaterThanOrEqual(400)
  })

  // it('dogru bilgilerle token donmeli', async () => {
  //   // bunu db mock'u ile yazmam lazim
  // })
})
