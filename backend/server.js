import dotenv from 'dotenv';
import app from './src/app.js';
import aiRoutes from './src/routes/ai.routes.js';
import express from 'express'

dotenv.config();
app.use(express.json())
app.use('/ai',aiRoutes)



app.get('/',(req,res)=>{
    res.send('Hi this is from servrer')
})


