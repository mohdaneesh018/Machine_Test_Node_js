import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express(); 

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.redirect('/categories');
});

app.use("/", categoryRoutes);
app.use("/", productRoutes);
app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});