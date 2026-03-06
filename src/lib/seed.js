const mysql = require("mysql2/promise");
const path = require("path");

// Load .env.local
require("dotenv").config({ path: path.resolve(process.cwd(), ".env.local") });

async function seed() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "3306"),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  console.log("Creating database...");
  await conn.query("CREATE DATABASE IF NOT EXISTS greenbasket");
  await conn.query("USE greenbasket");

  console.log("Creating tables...");

  await conn.query(`
    CREATE TABLE IF NOT EXISTS stores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      address VARCHAR(255),
      city VARCHAR(100),
      postcode VARCHAR(10),
      phone VARCHAR(20),
      store_type ENUM('headquarters','supermarket','express') DEFAULT 'supermarket',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      category VARCHAR(100),
      price DECIMAL(10,2) NOT NULL,
      unit VARCHAR(50),
      is_organic BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS inventory (
      id INT AUTO_INCREMENT PRIMARY KEY,
      store_id INT NOT NULL,
      product_id INT NOT NULL,
      quantity INT DEFAULT 0,
      low_stock_threshold INT DEFAULT 20,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (store_id) REFERENCES stores(id),
      FOREIGN KEY (product_id) REFERENCES products(id),
      UNIQUE KEY unique_store_product (store_id, product_id)
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_ref VARCHAR(20) NOT NULL UNIQUE,
      store_id INT NOT NULL,
      customer_name VARCHAR(200),
      customer_email VARCHAR(200),
      total_amount DECIMAL(10,2),
      status ENUM('pending','preparing','in_transit','delivered','cancelled') DEFAULT 'pending',
      delivery_type ENUM('delivery','click_collect') DEFAULT 'delivery',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (store_id) REFERENCES stores(id)
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      product_id INT NOT NULL,
      quantity INT NOT NULL,
      unit_price DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(200) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      full_name VARCHAR(200),
      role ENUM('admin','store_manager','staff') DEFAULT 'staff',
      store_id INT,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (store_id) REFERENCES stores(id)
    )
  `);

  console.log("Seeding stores...");
  const stores = [
    ["Westville HQ", "12 High Street", "Westville", "WV1 2AB", "01onal 234 5678", "headquarters"],
    ["Camden", "45 Camden Road", "London", "NW1 9QR", "020 7123 4567", "supermarket"],
    ["Shoreditch", "88 Brick Lane", "London", "E1 6RF", "020 7234 5678", "express"],
    ["Bristol", "22 Park Street", "Bristol", "BS1 5JA", "0117 123 4567", "supermarket"],
    ["Manchester", "15 Deansgate", "Manchester", "M3 1AZ", "0161 234 5678", "supermarket"],
    ["Leeds", "8 Briggate", "Leeds", "LS1 6AZ", "0113 234 5678", "supermarket"],
    ["Birmingham", "33 New Street", "Birmingham", "B2 4QA", "0121 234 5678", "supermarket"],
    ["Edinburgh", "55 Princes Street", "Edinburgh", "EH2 2DG", "0131 234 5678", "express"],
    ["Cardiff", "10 Queen Street", "Cardiff", "CF10 2BU", "029 2034 5678", "supermarket"],
    ["Liverpool", "27 Bold Street", "Liverpool", "L1 4DN", "0151 234 5678", "supermarket"],
    ["Brighton", "14 North Street", "Brighton", "BN1 1EB", "01273 234 567", "express"],
    ["Oxford", "6 Cornmarket Street", "Oxford", "OX1 3EX", "01865 234 567", "supermarket"],
    ["Cambridge", "19 Sidney Street", "Cambridge", "CB2 3HX", "01223 234 567", "supermarket"],
    ["Bath", "3 Milsom Street", "Bath", "BA1 1DA", "01225 234 567", "express"],
  ];
  for (const s of stores) {
    await conn.query("INSERT IGNORE INTO stores (name,address,city,postcode,phone,store_type) VALUES (?,?,?,?,?,?)", s);
  }

  console.log("Seeding products...");
  const products = [
    ["Organic Bananas", "Fruit", 1.2, "bunch", true],
    ["Free-Range Eggs (12)", "Dairy & Eggs", 3.5, "dozen", true],
    ["Sourdough Loaf", "Bakery", 2.8, "loaf", false],
    ["Organic Whole Milk 2L", "Dairy & Eggs", 1.85, "bottle", true],
    ["British Strawberries 400g", "Fruit", 2.5, "punnet", false],
    ["Organic Chicken Breast 500g", "Meat", 6.99, "pack", true],
    ["Atlantic Salmon Fillet", "Seafood", 5.49, "fillet", false],
    ["Organic Avocados (3)", "Fruit", 2.0, "pack", true],
    ["Cheddar Cheese Block 400g", "Dairy & Eggs", 3.25, "block", false],
    ["Organic Broccoli", "Vegetables", 1.1, "head", true],
    ["Basmati Rice 1kg", "Pantry", 2.2, "bag", false],
    ["Fresh Orange Juice 1L", "Drinks", 2.75, "carton", true],
  ];
  for (const p of products) {
    await conn.query("INSERT IGNORE INTO products (name,category,price,unit,is_organic) VALUES (?,?,?,?,?)", p);
  }

  console.log("Done! Database seeded successfully.");
  await conn.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
