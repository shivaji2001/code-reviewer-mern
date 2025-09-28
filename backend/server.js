import dotenv from 'dotenv';
import app from './src/app.js';
import aiRoutes from './src/routes/ai.routes.js'
dotenv.config();
app.use('/ai',aiRoutes)



app.get('/',(req,res)=>{
    res.send('Hi this is from servrer')
})


