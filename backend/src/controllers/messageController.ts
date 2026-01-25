import type { NextFunction, Response } from "express";
import type { AuthRequest } from "../middleware/auth";
import { Message } from "../models/Message";
import { Chat } from "../models/Chat";

export async function getMessages(
    req: AuthRequest,
    res: Response,
    next: NextFunction,
) {
    try {
        const userID = req.userID;
        const { chatId } = req.params;

        const chat = await Chat.findOne({
            _id: chatId,
            participants: userID,
        });
        if (!chat) {
            return res.status(404).json({ message: "Chat not found" });
        }
        const messages = await Message.find({ chat: chatId }).populate("sender","name email avatar").sort({ createdAt: 1 }); //oldest to newest
    } catch (error) { 
        res.status(500);
        next(error);
    }
}
