
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

import pool from "../config/db.js";

export const profilePicture = async (req, res) => {
    let saveFilePath;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image."
            });
        }

        const directory = path.join(
            process.cwd(),
            "uploads",
            "profilePicture"
        );

        await fs.mkdir(directory, { recursive: true });

        const filename = `${randomUUID()}.${req.validateImageTypes.ext}`;

        saveFilePath = path.join(directory, filename);

        const imagePath = `/uploads/profilePicture/${filename}`;

        await fs.writeFile(saveFilePath, req.file.buffer);

        const result = await pool.query(
            `UPDATE users
             SET profile_picture = $1
             WHERE id = $2
             RETURNING id, username, email, role, profile_picture`,
            [imagePath, req.user.id]
        );

        if (result.rows.length === 0) {
            await fs.unlink(saveFilePath);

            return res.status(404).json({
                message: "User not found."
            });
        }

        return res.status(200).json({
            message: "Profile picture uploaded successfully.",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Profile picture upload error:", error);

        if (saveFilePath) {
            await fs.unlink(saveFilePath).catch(() => {});
        }

        return res.status(500).json({
            message: "Failed to upload profile picture."
        });
    }
};
