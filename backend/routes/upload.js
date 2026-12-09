
import express from "express";
import multer from "multer";

import protect from "../middleware/auth.js";
import { validateImage } from "../middleware/validateImage.js";
import { profilePicture } from "../controllers/uploadController.js";
import { adminOnly } from "../middleware/role.js";
import { getProductById,
    getProducts,
    createProduct,
    deleteProduct,
    updateProduct } 
    from "../controllers/products.js";
  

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



router.get("/getproducts", getProducts);
router.get("/getproducts/:id", getProductById);

router.post(
    "/addproducts",
    protect,
    adminOnly,
    upload.single("productImage"),
    validateImage,
    createProduct
);

router.put(
    "/addproducts/:id",
    protect,
    adminOnly,
    upload.single("productImage"),
    updateProduct);
    
router.delete( "/addproducts/:id", protect,adminOnly, deleteProduct);


export default router;
