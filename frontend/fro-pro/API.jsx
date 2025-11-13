const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.listen(4000, () => console.log("🚀 Se 4000"));


const JWT_SECRET = "your_jwt_secret_key"; // use env variables in production

// ============================
// 🔑 REGISTER USER (if not already registered in /users POST)
app.post("/register", async (req, res) => {
  const { name, email, age, password, role } = req.body;

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (name, email, age, password, role) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, age, hashedPassword, role], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ User registered successfully", id: result.insertId });
  });
});

// ============================
// 🔐 LOGIN USER
app.post("/login", (req, res) => {
  const { email, password } = req.body;
 const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(401).json({ error: "User not found" });

    const user = results[0];

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    // create JWT token
    const token = jwt.sign({ id: user.id, role: user.role },
       JWT_SECRET,
        { expiresIn: "1h" });
    res.json({ message: "✅ Login successful", token,
       user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });
});

// ============================
// 🔒 PROTECTED ROUTE EXAMPLE
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1]; // Bearer TOKEN
  if (!token) return res.status(401).json({ error: "No token provided" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: "Invalid token" });
    req.user = decoded;
    next();
  });
}

//dhhjjff

function authMiddleware(req,res,next){
const token = req.headers('authorization'.split('')[1]);
if(!token) return res.status(401).json({massege:"name"});
jwt.verify(token, JWT_SECRET, (err, decoded) =>{
  if(err) return res.status(401).json({massege:"hybro"});
  req.user =decoded;
  next();
})
}

app.get('/users',authMiddleware, (req,res) =>{
  res.send('is my page');
})

