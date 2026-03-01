# 🧩 Node JS Machine Test

- This project is developed as part of a Node JS Machine Test.

It includes:

- Category Master (CRUD)
- Product Master (CRUD)
- Server-side Pagination
- RDBMS (MySQL) Integration
- Foreign Key Relationship

---

# 🚀 Tech Stack

- Node.js
- Express.js
- MySQL (RDBMS)
- EJS (View Engine)
- HTML + CSS

---

# 📌 Features Implemented

## 1️⃣ Category Master

- Add Category
- View Category List
- Update Category
- Delete Category
- Maximum Category Limit (Optional logic if applied)

---

## 2️⃣ Product Master

- Add Product
- View Product List
- Update Product
- Delete Product
- Each Product belongs to a Category (Foreign Key)
- Displays:
  - Product ID
  - Product Name
  - Category Name
  - Category ID

---

## 3️⃣ Server-Side Pagination

Pagination is implemented at database level using:

```sql
LIMIT ? OFFSET ?

If page size = 10 and user is on page 9
→ Records fetched = 90 to 100


Pagination logic:

offset = (page - 1) * limit

Only valid pages are accessible.


🗄️ Database Structure

Categories Table
Column	Type
id	INT (Primary Key, Auto Increment)
name	VARCHAR
Products Table
Column	Type
id	INT (Primary Key, Auto Increment)
name	VARCHAR
category_id	INT (Foreign Key → categories.id)


🔗 Relationship

One Category → Many Products

Foreign key constraint maintained

---

## 🔐 Environment Variables

- This project uses environment variables to keep sensitive information secure (like database password).

### 📁 Create a `.env` file in the root directory:

Example:

DB_PASSWORD=your_mysql_password_here

⚠️ Do NOT add quotes.
⚠️ Do NOT add spaces.
⚠️ Make sure `.env` is listed inside `.gitignore`.

### 📄 .gitignore should contain:

- node_modules
- .env 

---

▶️ How To Run The Project

Install dependencies

npm install

Configure database in your project

Update database connection in:

config/db.js

Start the server

npm start
or
nodemon server.js

Open browser: http://localhost:3000/categories

---

📂 Project Structure
Machine_Test_Node_JS/
│
├── controllers/
├── routes/
├── views/
├── config/
├── server.js
└── README.md

--- 

✅ Machine Test Requirements Covered

- HTML Page – Category Master (CRUD)
- HTML Page – Product Master (CRUD)
- Product belongs to a category
- Product list shows ProductId, ProductName, CategoryName, CategoryId
- Server-side pagination implemented
- RDBMS database used (MySQL)