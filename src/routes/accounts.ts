import { Router } from 'express'
import { transfer, getAccount, createAccount } from '../controllers/accountController'
import { authenticate } from '../middlewares/auth'

const router = Router()

router.post('/transfer', authenticate, transfer)
router.get('/:id', authenticate, getAccount)
router.post('/', authenticate, createAccount)

// TODO: hesap silme endpointi ekle

export default router
