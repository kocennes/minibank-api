import { Router } from 'express'
import { getUsers, createUser, getUserById } from '../controllers/userController'
import { authenticate } from '../middlewares/auth'

const router = Router()

router.get('/', getUsers)
router.post('/', createUser)
router.get('/:id', authenticate, getUserById)  // bunu ekledim ama test etmedim

export default router
