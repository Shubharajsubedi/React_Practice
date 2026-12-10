
import express from "express";
import { payment } from "../controllers/payment.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.post("/",  payment)

export default router;


