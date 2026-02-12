import 'reflect-metadata'
import { config } from 'dotenv'
config()

import app from './app'
import { AppDataSource } from './data-source'

const PORT = process.env.PORT || 3000

// veritabani baglantisi ve server baslatma
AppDataSource.initialize()
  .then(() => {
    console.log('veritabani baglantisi basarili')
    app.listen(PORT, () => {
      console.log(`server ${PORT} portunda calisiyor`)
    })
  })
  .catch((err) => {
    console.log('veritabani baglanti hatasi:')
    console.log(err)
  })
