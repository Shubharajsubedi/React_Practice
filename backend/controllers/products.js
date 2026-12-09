
import pool from "../config/db.js";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

// Folder for storing product images
const uploadDirectory = path.resolve("uploads/products");

// 1. Get all products
export const getProducts = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT * FROM products ORDER BY id DESC`
        );

        return res.status(200).json({
            message: "Products fetched successfully.",
            products: result.rows
        });

    } catch (error) {
        console.error("Get products error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};

// 2. Get product by ID
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM products WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        return res.status(200).json({
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Get product error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};

// 3. Create product (Admin only)
export const createProduct = async (req, res) => {
    let savedFilePath;

    try {
        const { name, price, stock = 0 } = req.body;

        // Check required fields
        if (!name?.trim() || price === undefined || price === "") {
            return res.status(400).json({
                message: "Product name and price are required."
            });
        }

        const parsedPrice = Number(price);
        const parsedStock = Number(stock);

        // Validate price and stock
        if (
            !Number.isInteger(parsedPrice) ||
            parsedPrice < 0 ||
            !Number.isInteger(parsedStock) ||
            parsedStock < 0
        ) {
            return res.status(400).json({
                message: "Price and stock must be valid non-negative integers."
            });
        }

        // Check uploaded image
        if (!req.file || !req.validateImageType ) {
            return res.status(400).json({
                message: "Please upload a valid product image."
            });
        }

        await fs.mkdir(uploadDirectory, { recursive: true });

        // Generate unique image name
        const filename = `${randomUUID()}.${req.validateImageType.ext}`;

        savedFilePath = path.join(uploadDirectory, filename);

        // Save image to uploads folder
        await fs.writeFile(savedFilePath, req.file.buffer, {
            flag: "wx"
        });

        const imageUrl = `/uploads/products/${filename}`;

        // Save product details in PostgreSQL
        const result = await pool.query(
            `INSERT INTO products (name, price, product_image, stock)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [name.trim(), parsedPrice, imageUrl, parsedStock]
        );

        return res.status(201).json({
            message: "Product created successfully.",
            product: result.rows[0]
        });

    } catch (error) {
        if (savedFilePath) {
            await fs.unlink(savedFilePath).catch(() => {});
        }

        console.error("Create product error:", error);

        return res.status(500).json({
            message: "Unable to create product."
        });
    }
};

// 4. Update product (Admin only)
export const updateProduct = async (req, res) => {
    let savedFilePath;

    try {
        const { id } = req.params;
        const { name, price, stock } = req.body;

        const existing = await pool.query(
            "SELECT * FROM products WHERE id = $1",
            [id]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        const oldProduct = existing.rows[0];



        if (
            !updatedName ||
            !Number.isInteger(updatedPrice) ||
            updatedPrice < 0 ||
            !Number.isInteger(updatedStock) ||
            updatedStock < 0
        ) {
            return res.status(400).json({
                message: "Enter valid product details."
            });
        }

        let imageUrl = oldProduct.product_image;

        // Upload a new image only if provided
        if (req.file) {
            if (!req.validateImageType) {
                return res.status(400).json({
                    message: "Invalid product image."
                });
            }

            await fs.mkdir(uploadDirectory, { recursive: true });

            const filename = `${randomUUID()}.${req.validateImageType.ext}`;

            savedFilePath = path.join(uploadDirectory, filename);

            await fs.writeFile(savedFilePath, req.file.buffer, {
                flag: "wx"
            });

            imageUrl = `/uploads/products/${filename}`;
        }

        const result = await pool.query(
            `UPDATE products
             SET name = $1,
                 price = $2,
                 product_image = $3,
                 stock = $4
             WHERE id = $5
             RETURNING *`,
            [updatedName, updatedPrice, imageUrl, updatedStock, id]
        );

        // Delete old image after successful update
        if (req.file && oldProduct.product_image) {
            const oldFilename = path.basename(oldProduct.product_image);
            const oldImagePath = path.join(uploadDirectory, oldFilename);

            await fs.unlink(oldImagePath).catch(() => {});
        }

        return res.status(200).json({
            message: "Product updated successfully.",
            product: result.rows[0]
        });

    } catch (error) {
        if (savedFilePath) {
            await fs.unlink(savedFilePath).catch(() => {});
        }

        console.error("Update product error:", error);

        return res.status(500).json({
            message: "Unable to update product."
        });
    }
};

// 5. Delete product (Admin only)
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM products
             WHERE id = $1
             RETURNING product_image`
            ,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        // Delete the associated image
        if (result.rows[0].product_image) {
            const filename = path.basename(result.rows[0].product_image);
            const imagePath = path.join(uploadDirectory, filename);

            await fs.unlink(imagePath).catch(() => {});
        }

        return res.status(200).json({
            message: "Product deleted successfully."
        });

    } catch (error) {
        console.error("Delete product error:", error);

        return res.status(500).json({
            message: "Unable to delete product."
        });
    }
};
