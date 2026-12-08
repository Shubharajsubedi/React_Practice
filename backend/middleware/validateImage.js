
import { fileTypeFromBuffer } from "file-type";

const allowedTypes = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
};

export const validateImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image."
            });
        }

        const detectedType = await fileTypeFromBuffer(req.file.buffer);

        if (!detectedType || !allowedTypes[detectedType.mime]) {
            return res.status(400).json({
                message: "Only JPG, PNG and WebP images are allowed."
            });
        }

        req.validateImageTypes = {
            ext: allowedTypes[detectedType.mime],
            mime: detectedType.mime
        };

        next();

    } catch (error) {
        console.error("Image validation error:", error);

        return res.status(500).json({
            message: "Image validation failed."
        });
    }
};
