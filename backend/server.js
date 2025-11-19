import express from 'express'
import cors from 'cors'
import 'dotenv/config' 
import connectDB from './config/mongodb.js' 
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
// Safe direct bindings for critical doctor profile route (defensive in case router fails to load)
import authDoctor from './middlewares/authDoctor.js'
import { doctorProfile } from './controllers/doctorController.js'
import userRouter from './routes/userRoute.js'


// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)

// Defensive duplicate registration to ensure /api/doctor/profile is always available
// This will no-op if the same route exists in the router; Express will evaluate in order
app.get('/api/doctor/profile', authDoctor, doctorProfile)


app.get('/',(req,res)=>{
res.send ('API WORKING ')
})

app.listen(port,()=> console.log ("server started",port))