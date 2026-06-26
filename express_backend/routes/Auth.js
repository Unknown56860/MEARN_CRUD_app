import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import config from "../config.js";

import * as Auth from "../controller/Auth.js"

const JWT_SECRET = config.JWT_SECRET;

const AuthRouter = express.Router();

AuthRouter.post("/", async (req, res) => {
    const email = req.body.email;
    try{
        const data = await Auth.findByEmail(email);
        if(data) {
            return res.status(200).json({message: "success"});
        } else {
            return res.status(404).json({message: "failed"});
        }
    } catch(error) {
        return res.status(500).json({error: error.message});
    }
});

AuthRouter.post('/login', async (req, res) => {
    const data = req.body;
    try {
        const user = await Auth.findByEmail(data.email);
        if(!user) {
            return res.status(404).json({message: "User does not exist"});
        }
        const passwordMatch = await bcrypt.compare(data.password, user.password);
        if(passwordMatch) {
            const token = jwt.sign(
                { userId: user._id },
                JWT_SECRET,
                { expiresIn: "1d" }
            )
            return res.status(200).json({message: "success", token: token});
        } else {
            return res.status(401).json({message: "Wrong password"});
        }
    } catch(error) {
        return res.status(500).json({error: error.message});
    }
});

AuthRouter.post('/register', async (req, res) => {
    const data = req.body;
    try {
        const user = await Auth.findByEmail(data.email);
        if(user) {
            return res.status(409).json({message: "User already exists"});
        }
        const hashedPass = await bcrypt.hash(data.password, 10);
        const newUser = {
            name: data.name,
            email: data.email,
            password: hashedPass
        }
        const createdUser = await Auth.create(newUser);
        return res.status(201).json({message: "success"});
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
});

AuthRouter.put('/update', async (req, res) => {
    const data = req.body
    try {
        const user = await Auth.findByEmail(data.email);
        if(!user) {
            return res.status(404).json({message: "User does not exist"});
        }
        const hashedPass = await bcrypt.hash(data.password, 10);
        const newUser = {
            name: data.name,
            email: data.email,
            password: hashedPass
        }
        const createdUser = await Auth.updateByEmail(data.email, newUser);
        return res.status(200).json({message: "success"});
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
});

AuthRouter.delete('/delete', async (req, res) => {
    const data = req.body;
    try {
        const user = await Auth.findByEmail(data.email);
        if(!user) {
            return res.status(404).json({message: "User does not exist"});
        }
        const passwordMatch = await bcrypt.compare(data.password, user.password);
        if(!passwordMatch) {
            return res.status(401).json({message: "Wrong password"});
        }
        const daletedUser = await Auth.deleteByEmail(data.email);
        return res.status(200).json({message: "success"});
    } catch(error) {
        return res.status(500).json({error: error.message});
    }
});

export default AuthRouter;
