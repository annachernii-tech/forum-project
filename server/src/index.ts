import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import db from "./lib/db";

import User from "./models/User";
import Post from "./models/Post";
import Comment from "./models/Comment";

import "./models/associations";

import  { authMiddleware } from "./middleware/authMiddleware";
import  type { AuthRequest } from "./middleware/authMiddleware";

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.post("/auth/register", async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        });

        res.json(user);
    } catch {
        res.status(500).json({
        message: "Registration error",
        });
    }
});

app.post("/auth/login", async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            where: { email },
        });

        if (!user) {
            return res.status(400).json({
                message: "User not found",
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Wrong password",
            });
        }

        const token = jwt.sign( { id: user.id,}, "SUPER_SECRET", { expiresIn: "7d"} );

        res.cookie("token", token, { httpOnly: true});

        res.json({ message: "Logged in",});
    } catch {
        res.status(500).json({ message: "Login error"});
    }
});

app.post("/auth/logout", (req: Request, res: Response) => {
    res.clearCookie("token");

    res.json({
        message: "Logged out",
    });
});

app.get("/posts", authMiddleware, async (req: AuthRequest, res: Response) => {
    const posts = await Post.findAll({
        include: [User, Comment],
    });

    res.json(posts);
    }
);

app.post("/posts", authMiddleware, async (req: AuthRequest, res: Response) => {
    const { title, content } = req.body;

    const post = await Post.create({
        title,
        content,
        userId: req.userId,
    });

    res.json(post);
    }
);

app.post("/posts/:id/comments", authMiddleware, async (req: AuthRequest, res: Response) => {
    const { text } = req.body;

    const postId = Number(req.params.id);
    const post = await Post.findByPk(postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found",
        });
    }

    if (post.locked) {
        return res.status(400).json({
            message: "Post is locked",
        });
    }

    const comment = await Comment.create({
        text,
        userId: req.userId,
        postId: post.id,
    });

    res.json(comment);
  }
);

app.patch("/posts/:id/lock", authMiddleware, async (req: AuthRequest, res: Response) => {
    const postId = Number(req.params.id);
    const post = await Post.findByPk(postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found",
        });
    }

    if (post.userId !== req.userId) {
        return res.status(403).json({
            message: "Forbidden",
        });
    }

    post.locked = true;

    await post.save();

    res.json(post);
  }
);

app.get("/users/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
    const userId = Number(req.params.id);
    const user = await User.findByPk(userId, {
        include: [Post],
        attributes: ["id", "username", "email"],
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    res.json(user);
    }
);

const start = async () => {
    try {
        await db.authenticate();

        await db.sync({
        alter: true,
        });

        console.log("Database connected");

        app.listen(3000, () => {
        console.log("Server started on port 3000");
        });
    } catch (error) {
        console.log(error);
    }
};

start();