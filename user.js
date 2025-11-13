const express = require("express");
const mysql = require("mysql2");
const app = express();
app.use(express.json());
app.listen(3000, () => console.log("🚀 coonnection of server it is ok 3000"));

// ✅ 1. Connect to MySQL Database
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // your MySQL username
  password: "", // your MySQL password (if any)
  database: "user", // must exist in MySQL
});


// ✅ 2. Connect and Log
db.connect((err) =>{
    if(err){
        console.log("database is faii=led",err.message);
        process.exit(1);

    }
    console.log("database is conected");
})
//selecting form data base
app.get("/user", (req,res) =>{
    const select ="SELECT * FROM user";
    db.query(select, (err,result) =>{
        if(err) return res.status(500).json({error:err.message});
        res.json(result);
    });
});
 // inserting
 app.post("/user", (req,res) =>{
    const {name, email,password} =req.body;
    const insertId = "INSERT INTO user (name, email, password) VALUES (?,?,?)";
    db.query(insertId, [name, email, password], (err,result) =>{
        if(err)  return res.status(500).json({error:err.message});
        res.json(result);
    })
 })

 //updating dat from database

app.put('/user/:id', (req,res) =>{
    const {name, email, password} = req.body;
    const {id} = req.params;
    const update  = "UPDATE user SET name=?, email=?, password=? WHERE id=?";
    db.query(update, [name, email, password, id], (err) => {
        if(err) return res.status(500).json({error:err});
        res.json({massege:"updated"});
    })
})

// delete
app.delete('/user', (req,res) =>{
    db.query("DELETE * FROM user", [req.params.id], (err) =>{
        if(err) return res.status(500).json({error:err});
        res.json({massege:"is deleted"});
    })
})

