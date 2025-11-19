import express from 'express'
import cors from 'cors'
import userRouter from '../routes/userRoute.js'
import doctorRouter from '../routes/doctorRoute.js'
import adminRouter from '../routes/adminroute.js'

export function createApp() {
  const app = express()
  app.use(express.json())
  app.use(cors())
  app.use('/api/user', userRouter)
  app.use('/api/doctor', doctorRouter)
  app.use('/api/admin', adminRouter)
  app.get('/', (req, res) => res.send('TEST API'))
  return app
}
