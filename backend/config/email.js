import nodemailer from "nodemailer";

export const sendEmail = async (email, resetLink) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Shopping Cart Password Reset",
        text: `You requested a password reset.

Visit this link to reset your password:
${resetLink}

This link expires in 15 minutes.

If you did not request this, ignore this email.`,
        html: `
            <h2>Password Reset Request</h2>
            <p>You requested to reset your Shopping Cart password.</p>
            <a href="${resetLink}"
               style="background:#2563eb;color:white;padding:12px 20px;text-decoration:none;border-radius:5px;">
                Reset Password
            </a>
            <p>This link expires in 15 minutes.</p>
            <p>If you did not request this, ignore this email.</p>
        `
    });
};