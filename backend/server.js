
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "./routes/auth.js";
import uploadRoutes from "./routes/upload.js";
import stripeRoutes from "./routes/stripe.js";


dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static(
    path.join(process.cwd(), "uploads")
));

app.use("/auth", authRoutes);
app.use("/upload", uploadRoutes);
app.use("/payment",stripeRoutes);



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
