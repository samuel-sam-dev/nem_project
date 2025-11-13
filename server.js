
const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.listen(4000, () => console.log("🚀 coonnection of server it is ok 4000"));

// ✅ 1. Connect to MySQL Database
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // your MySQL username
  password: "", // your MySQL password (if any)
  database: "react_pro", // must exist in MySQL
});

// ✅ 2. Connect and Log
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
  console.log("✅ MySQL Connected!");


  // ✅ 3. Create Tables Sequentially
  const users = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100),
      age INT,
      password VARCHAR(100),
      role ENUM('admin','tenant') DEFAULT 'tenant',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const properties = `
    CREATE TABLE IF NOT EXISTS properties (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      address VARCHAR(100),
      rent_amount DECIMAL(10,2),
      status ENUM('available','occupied') DEFAULT 'available',
      image_url VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const tenants = `
    CREATE TABLE IF NOT EXISTS tenants (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT,
      property_id INT,
      lease_start_date DATE,
      lease_end_date DATE,
      rent_due_day INT,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (property_id) REFERENCES properties(id)
    )
  `;

  const payments = `
    CREATE TABLE IF NOT EXISTS payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tenant_id INT,
      amount DECIMAL(10,2),
      payment_date DATE,
      status ENUM('paid','pending') DEFAULT 'pending',
      FOREIGN KEY (tenant_id) REFERENCES tenants(id)
    )
  `;

  const maintenance = `
    CREATE TABLE IF NOT EXISTS maintenance (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tenant_id INT,
      property_id INT,
      description TEXT,
      status ENUM('open','in_progress','completed') DEFAULT 'open',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id),
      FOREIGN KEY (property_id) REFERENCES properties(id)
    )
  `;

  // ✅ Sequentially create tables
  db.query(users, (err) => {
    if (err) throw err;
    console.log("✅ Table 'users' ready");

    db.query(properties, (err) => {
      if (err) throw err;
      console.log("✅ Table 'properties' ready");

      db.query(tenants, (err) => {
        if (err) throw err;
        console.log("✅ Table 'tenants' ready");

        db.query(payments, (err) => {
          if (err) throw err;
          console.log("✅ Table 'payments' ready");

          db.query(maintenance, (err) => {
            if (err) throw err;
            console.log("✅ Table 'maintenance' ready");
            console.log("🎉 All tables created successfully!");
          });
        });
      });
    });
  });
});

// ✅ SQL Debug Logger
db.on("enqueue", (sequence) => {
  if ("sql" in sequence) console.log("🧩 Executing SQL:", sequence.sql);
});

// ============================
// 📍 USERS CRUD
// ============================

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err)
       return res.status(500).json({ error: err });
    res.json(result);
  });
});

app.post("/users", (req, res) => {
  const { name, email, age, password, role } = req.body;
   
  
  const sql = "INSERT INTO users (name, email, age, password, role) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, age, hashedPassword, role], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ User added successfully", id: result.insertId });
  });
});

app.put("/users/:id", (req, res) => {
  const { name, email, age, password, role } = req.body;
  const { id } = req.params;
  const sql = "UPDATE users SET name=?, email=?, age=?, password=?, role=? WHERE id=?";
  db.query(sql, [name, email, age, password, role, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ User updated successfully" });
  });
});

app.delete("/users/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "🗑️ User deleted successfully" });
  });
});

// ============================
// 🏢 PROPERTIES CRUD

// ============================

app.get("/properties", (req, res) => {
  db.query("SELECT * FROM properties", (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});

app.post("/properties", (req, res) => {
  const { name, address, rent_amount, status, image_url } = req.body;
  const sql = "INSERT INTO properties (name, address, rent_amount, status, image_url) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, address, rent_amount, status, image_url], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Property added successfully", id: result.insertId });
  });
});

app.put("/properties/:id", (req, res) => {
  const { name, address, rent_amount, status, image_url } = req.body;
  const sql = "UPDATE properties SET name=?, address=?, rent_amount=?, status=?, image_url=? WHERE id=?";
  db.query(sql, [name, address, rent_amount, status, image_url, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Property updated successfully" });
  });
});

app.delete("/properties/:id", (req, res) => {
  db.query("DELETE FROM properties WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "🗑️ Property deleted successfully" });
  });
});

// ============================
// 👥 TENANTS CRUD
// ============================

app.get("/tenants", (req, res) => {
  db.query(
    `SELECT t.*, u.name AS tenant_name, p.name AS property_name
     FROM tenants t
     JOIN users u ON t.user_id = u.id
     JOIN properties p ON t.property_id = p.id`,
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json(result);
    }
  );
});

app.post("/tenants", (req, res) => {
  const { user_id, property_id, lease_start_date, lease_end_date, rent_due_day } = req.body;
  const sql = "INSERT INTO tenants (user_id, property_id, lease_start_date, lease_end_date, rent_due_day) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [user_id, property_id, lease_start_date, lease_end_date, rent_due_day], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Tenant added successfully", id: result.insertId });
  });
});

app.put("/tenants/:id", (req, res) => {
  const { user_id, property_id, lease_start_date, lease_end_date, rent_due_day } = req.body;
  const sql = "UPDATE tenants SET user_id=?, property_id=?, lease_start_date=?, lease_end_date=?, rent_due_day=? WHERE id=?";
  db.query(sql, [user_id, property_id, lease_start_date, lease_end_date, rent_due_day, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Tenant updated successfully" });
  });
});

app.delete("/tenants/:id", (req, res) => {
  db.query("DELETE FROM tenants WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "🗑️ Tenant deleted successfully" });
  });
});

// ============================
// 💵 PAYMENTS CRUD
// ============================

app.get("/payments", (req, res) => {
  db.query(
    `SELECT pay.*, u.name AS tenant_name, p.name AS property_name
     FROM payments pay
     JOIN tenants t ON pay.tenant_id = t.id
     JOIN users u ON t.user_id = u.id
     JOIN properties p ON t.property_id = p.id`,
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json(result);
    }
  );
});

app.post("/payments", (req, res) => {
  const { tenant_id, amount, payment_date, status } = req.body;
  const sql = "INSERT INTO payments (tenant_id, amount, payment_date, status) VALUES (?, ?, ?, ?)";
  db.query(sql, [tenant_id, amount, payment_date, status], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Payment added successfully", id: result.insertId });
  });
});

// ============================
// 🧰 MAINTENANCE CRUD
// ============================

app.get("/maintenance", (req, res) => {
  db.query(
    `SELECT m.*, u.name AS tenant_name, p.name AS property_name
     FROM maintenance m
     JOIN tenants t ON m.tenant_id = t.id
     JOIN users u ON t.user_id = u.id
     JOIN properties p ON m.property_id = p.id`,
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json(result);
    }
  );
});

app.post("/maintenance", (req, res) => {
  const { tenant_id, property_id, description, status } = req.body;
  const sql = "INSERT INTO maintenance (tenant_id, property_id, description, status) VALUES (?, ?, ?, ?)";
  db.query(sql, [tenant_id, property_id, description, status], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Maintenance request added successfully", id: result.insertId });
  });
});


