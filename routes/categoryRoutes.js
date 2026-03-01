import express from 'express';
import {
    getCategories,
    addCategory,
    deleteCategory,
    editCategoryPage,
    updateCategory
} from '../controllers/categoryController.js';

const router = express.Router();

router.get('/', getCategories);
router.post('/add', addCategory);
router.get('/delete/:id', deleteCategory);
router.get("/categories/edit/:id", editCategoryPage);
router.post("/categories/update/:id", updateCategory);

export default router;