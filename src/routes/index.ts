import { Router } from 'express'
import healthRouter from './health'
import usersRouter from './users'
import authRouter from './auth'
import accountsRouter from './accounts'

const router = Router()

// tum routelar buradan yonetiliyor
router.use('/health', healthRouter)
router.use('/auth', authRouter)
router.use('/users', usersRouter)
router.use('/accounts', accountsRouter)

export default router
