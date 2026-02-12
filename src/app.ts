import express from 'express'
import cors from 'cors'
import routes from './routes'
import { errorHandler } from './middlewares/errorHandler'
import 'reflect-metadata'

const app = express()

app.use(cors())
app.use(express.json())

// routelar
app.use('/api', routes)

// hata yakalama
app.use(errorHandler)

export default app
