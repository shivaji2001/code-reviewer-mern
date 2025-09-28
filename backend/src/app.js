import express from 'express';
import cors from 'cors';
const app=express();
const PORT=process.env.PORT||8080;
app.use(cors());
app.listen(PORT,()=>{
    console.log(`Server is running on PORT:${PORT}`)
})
export default app;