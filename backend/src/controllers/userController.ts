import type { NextFunction, Response } from 'express';
import type { AuthRequest } from '../middleware/auth';
import { User } from '../models/User';
export async function getUsers(req:AuthRequest,res:Response,next:NextFunction)
{
try {
    const userID=req.userID;

    const users = await User.find({ _id: { $ne: userID } })
    .select("name email avatar")
    .limit(50)

    res.json(users);
} catch (error) {
    res.status(500)
    next(error);
}
}