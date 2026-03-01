import express from 'express';
import {
    getProducts,
    addProduct,
    deleteProduct,
    editProductPage,
    updateProduct
} from '../controllers/productController.js'; 

const router = express.Router();

router.get('/', getProducts);
router.post('/add', addProduct);
router.get('/delete/:id', deleteProduct);
router.get("/products/edit/:id", editProductPage);
router.post("/products/update/:id", updateProduct);

export default router;