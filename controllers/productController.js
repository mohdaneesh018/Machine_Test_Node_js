import db from '../config/db.js';

export const getProducts = (req, res) => {

    const limit = 10;
    let page = parseInt(req.query.page) || 1;

    db.query("SELECT COUNT(*) AS total FROM products", (err, countResult) => {

        if (err) throw err;

        const totalRecords = countResult[0].total;
        const totalPages = Math.ceil(totalRecords / limit);

        if (page > totalPages) page = totalPages;
        if (page < 1) page = 1;

        const offset = (page - 1) * limit;

        const query = `
            SELECT p.id, p.name,
                   c.name AS categoryName,
                   c.id AS categoryId
            FROM products p
            JOIN categories c ON p.category_id = c.id
            ORDER BY p.id ASC
            LIMIT ? OFFSET ?
        `;

        db.query(query, [limit, offset], (err, result) => {

            if (err) throw err;

            db.query("SELECT * FROM categories", (err, categoriesResult) => {

                if (err) throw err;

                res.render("products", {
                    products: result,
                    categories: categoriesResult,
                    page,
                    totalPages
                });
            });
        });

    });
};

export const addProduct = (req, res) => {

    const { name, category_id } = req.body;

    const page = req.query.page || 1;

    db.query(
        "INSERT INTO products (name, category_id) VALUES (?, ?)",
        [name, category_id],
        (err) => {

            if (err) throw err;

            res.redirect(`/products?page=${page}`);
        }
    );
};

export const editProductPage = (req, res) => {

    const id = req.params.id;

    db.query("SELECT * FROM products WHERE id = ?", [id], (err, productResult) => {

        if (err) throw err;

        db.query("SELECT * FROM categories", (err, categoriesResult) => {

            if (err) throw err;

            res.render("editProduct", {
                product: productResult[0],
                categories: categoriesResult
            });

        });
    });
};

export const updateProduct = (req, res) => {

    const id = req.params.id;
    const { name, category_id } = req.body;

    db.query(
        "UPDATE products SET name = ?, category_id = ? WHERE id = ?",
        [name, category_id, id],
        (err) => {
            if (err) throw err;
            res.redirect("/products");
        }
    );
};

export const deleteProduct = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM products WHERE id=?", [id], () => {
        res.redirect('/products');
    });
};