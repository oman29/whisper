import express from "express";
import { clerkMiddleware } from '@clerk/express'
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import messageRoutes from "./routes/messageRoutes";
import chatRoutes from "./routes/chatRoutes";
import { errorHandler } from "./middleware/errorHandler";
const app = express();
app.use(express.json());
app.use(clerkMiddleware())
app.get("/health",(req,res)=>{
    res.status(200).json({status:"OK",message:"Server is healthy"});
})

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/messages",messageRoutes);
app.use("/api/chats",chatRoutes);

//error handler must be the last middleware because it catches errors from previous middlewares
app.use(errorHandler);
export default app;


