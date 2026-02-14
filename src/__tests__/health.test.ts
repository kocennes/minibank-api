import request from 'supertest'
import app from '../app'

// health endpoint testi
describe('Health', () => {
  it('calisiyor mu kontrol et', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
  })
})
