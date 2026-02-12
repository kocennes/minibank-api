import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ status: 'ok', mesaj: 'api calisiyor' })
})

export default router
