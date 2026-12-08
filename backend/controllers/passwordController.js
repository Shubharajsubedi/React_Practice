
import { sendEmail } from "../config/email.js";
import pool from "../config/db.js";
import crypto from "crypto";
import bcrypt from "bcryptjs";

// FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            message: "Please provide your email."
        });
    }

    try {
        const result = await pool.query(
            "SELECT id, email FROM users WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        // Use a generic response to avoid revealing registered emails.
        const successMessage = {
            message: "If this email is registered, a reset link has been sent."
        };

        if (result.rows.length === 0) {
            return res.status(200).json(successMessage);
        }

        const user = result.rows[0];

        // Generate a secure random token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Hash the token before storing it
        const tokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // Token expires after 15 minutes
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

        // Remove older reset tokens for this user
        await pool.query(
            "DELETE FROM password_reset WHERE user_id = $1",
            [user.id]
        );

        // Store hashed token in PostgreSQL
        await pool.query(
            `INSERT INTO password_reset
            (user_id, token_hash, expires_at)
            VALUES ($1, $2, $3)`,
            [user.id, tokenHash, expiresAt]
        );

        const resetLink =
            `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

        try {
            await sendEmail(user.email, resetLink);
        } catch (emailError) {
            // Remove the token if the email could not be sent
            await pool.query(
                "DELETE FROM password_reset WHERE user_id = $1",
                [user.id]
            );

            console.error("Email sending error:", emailError);

            return res.status(500).json({
                message: "Unable to send reset email. Please try again."
            });
        }

        return res.status(200).json(successMessage);

    } catch (error) {
        console.error("Forgot password error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};


// RESET PASSWORD
export const resetPassword = async (req, res) => {
    const { password } = req.body;
    const { token } = req.params;

    if (!password || password.length < 6) {
        return res.status(400).json({
            message: "Password must contain at least 6 characters."
        });
    }

    if (!token) {
        return res.status(400).json({
            message: "Reset token is required."
        });
    }

    let client;

    try {
        // Hash the token received from the URL
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        client = await pool.connect();

        await client.query("BEGIN");

        // Check whether token exists and has not expired
        const result = await client.query(
            `SELECT user_id
             FROM password_reset
             WHERE token_hash = $1
             AND expires_at > NOW()
             FOR UPDATE`,
            [tokenHash]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                message: "This reset link is invalid or expired."
            });
        }

        const userId = result.rows[0].user_id;

        // Hash the new password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update password in users table
        await client.query(
            "UPDATE users SET password = $1 WHERE id = $2",
            [hashedPassword, userId]
        );

        // Delete reset token so it cannot be reused
        await client.query(
            "DELETE FROM password_reset WHERE user_id = $1",
            [userId]
        );

        await client.query("COMMIT");

        return res.status(200).json({
            message: "Your password has been successfully reset."
        });

    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        console.error("Reset password error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });

    } finally {
        if (client) {
            client.release();
        }
    }
};
