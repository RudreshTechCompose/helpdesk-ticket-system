import express from 'express';
// import itemRoutes from './routes/itemRoutes';
// import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());
app.get("/helth",(req,resp)=>{
resp.send("server is up and running")
})

// Routes
// app.use('/api/items', itemRoutes);

// Global error handler (should be after routes)
// app.use(errorHandler);

export default app;