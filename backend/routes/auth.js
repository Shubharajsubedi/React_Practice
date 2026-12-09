import express from "express";

import {
    getme,
    login,
    logout,
    register,
    deleteUser,
    getAll
} from "../controllers/auth.js";

import {
    forgotPassword,
    resetPassword
} from "../controllers/passwordController.js";



import protect from "../middleware/auth.js";


const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/getme", protect,getme);
router.delete("/delete",protect,deleteUser);
router.get("/users",protect,getAll);


router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;