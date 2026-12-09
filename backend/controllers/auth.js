
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

import pool from "../config/db.js";

// Cookie settings
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/"
};

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SCERET_KEY,
        { expiresIn: "30d" }
    );
};

// REGISTER CUSTOMER
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters."
            });
        }

        // Check whether email already exists
        const userExists = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [email]
        );

        if (userExists.rows.length > 0) {
            return res.status(409).json({
                message: "User already exists."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Generate unique ID
        const id = randomUUID();

        // Insert customer into PostgreSQL
        const result = await pool.query(
            `INSERT INTO users
            (username, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING id, username, email, role`,
            [ username, email, hashedPassword, "customer"]
        );

        const user = result.rows[0];

        // Generate token
        const token = generateToken(user.id);

        res.cookie("token", token, cookieOptions);

        return res.status(201).json({
            message: "Registration successful.",
            user
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};


// LOGIN ADMIN OR CUSTOMER
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields."
            });
        }

        // Find user by email
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const foundUser = result.rows[0];

        // Compare password
        const verify = await bcrypt.compare(
            password,
            foundUser.password
        );

        if (!verify) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Generate token using user ID
        const token = generateToken(foundUser.id);

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            message: "Login successful.",
            user: {
                id: foundUser.id,
                username: foundUser.username,
                email: foundUser.email,
                role: foundUser.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};


// LOGOUT
export const logout = async (req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        message: "You have logged out successfully."
    });
};


// GET LOGGED-IN USER
export const getme = async (req, res) => {
    return res.status(200).json({
        user: req.user
    });
};

//delete users 
export const deleteUser = async (req,res) => {
    try {
        const userId = req.user.id;
        const deluser = await pool.query(
            "DELETE FROM users WHERE id = $1 RETURNING id",
            [userId]
        )

        if(deluser.rows.length === 0 ){
            return res.status(400).json({
                message:"User with this is not found."
            })
        }
        res.clearCookie("token", cookieOptions)
        
    } catch (error) {
      console.log("Error while deleting the user",error) 
      return res.status(500).json({
        message: "Server error while deleting the user."
      }) 
    }
}


//getall users 
export const getAll = async(req,res) => {
    try {
        const fetechUsers = await pool.query(
            "SELECT id,username,email,role,created_at from users ORDER BY created_at DESC"
        );

       return res.status(200).json({
        message: "User fetched successfully.",
        users:fetechUsers.rows
       });
       
    } catch (error) {
       console.log("error while loading login details",error) 
       return res.status(500).json({
         message: "Internal Server error while fetching User "
       }) 
    }
}
