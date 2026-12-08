
import express from "express";
import multer from "multer";

import protect from "../middleware/auth.js";
import { validateImage } from "../middleware/validateImage.js";
import { profilePicture } from "../controllers/uploadController.js";

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

router.post(
    "/profile-picture",
    protect,
    upload.single("profilePicture"),
    validateImage,
    profilePicture
);

export default router;
