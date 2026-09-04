import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { validateUserLogin } from "../services/user.service.js";
dotenv.config();
export async function loginUser(req, res, next) {
     try {
    const { email, password } = req.body;
    console.log(email, password)
    if (!email || !password) {
      return res.status(401).json({
        message: "Please enter credentials",
        status: 401,
      });
    }
    const user = await validateUserLogin(email);
    if (!user) {
      return res.status(401).json({
        message: "Please enter valid credentials",
        status: 401,
      });
    }
    const userWithoutPassword = { ...user };
    // delete userWithoutPassword.password
    // const token = jwt.sign({ email: email }, process.env.JWT_SECRET, {
    //   algorithm: "RS256",
    // });
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "1h",
});
    return res.status(200).json({
      message: "User Logged in!",
      status: 200,
      user:userWithoutPassword,
      token:token,
    });
    
  } catch (err) {
    return res.status(500).json({
      message: "Error occured!",
      status: 500,
    });
  }
}
