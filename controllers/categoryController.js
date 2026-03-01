import db from '../config/db.js';

export const getCategories = (req, res) => {
    db.query("SELECT * FROM categories", (err, result) => {
        if (err) throw err;
        res.render('categories', { categories: result });
    });
};

export const addCategory = (req, res) => {
    const { name } = req.body;

    db.query("SELECT COUNT(*) AS total FROM categories", (err, result) => {

        if (err) throw err;

        const totalCategories = result[0].total;

        if (totalCategories >= 10) {
            return res.send("<h3>Maximum 10 categories allowed</h3><a href='/categories'>Go Back</a>");
        }

        db.query(
            "INSERT INTO categories (name) VALUES (?)",
            [name],
            (err) => {
                if (err) throw err;
                res.redirect('/categories');
            }
        );
    });
};

export const editCategoryPage = (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM categories WHERE id = ?", [id], (err, result) => {
        if (err) throw err;

        res.render("editCategory", {
            category: result[0]
        });
    });
};

export const updateCategory = (req, res) => {
    const id = req.params.id;
    const { name } = req.body;

    db.query(
        "UPDATE categories SET name = ? WHERE id = ?",
        [name, id],
        (err) => {
            if (err) throw err;
            res.redirect("/categories");
        }
    );
};

export const deleteCategory = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM categories WHERE id=?", [id], () => {
        res.redirect('/categories');
    });
};