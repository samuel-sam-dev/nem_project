const express = require('express');
const app = express();
const port =2000;
const mysql =require('mysql2');
app.use(express.json());




 const conn = mysql.createConnection({
   host: "localhost",
   user: "root", // your MySQL username
   password: "", // your MySQL password (if any)
   database: "school", // must exist in MySQL
 });
 

// ✅ 2. Connect and Log
conn.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
  console.log("MySQL Connected!");
});

const tb ='CREATE TABLE users(ID INT PRIMATY KEY,name varchar(100), email varchar(100)';
conn.query(tb, (err) =>{
    if(err){
        console.error("error");
    }
  
})

app.get('/users', (req, res) =>{
    const sql ='SELECT * FROM users';
    conn.query(sql, (err,result)=>{
        if(err){
            console.log("error")
        }
        res.json(result)
    })
  
} );

app.post("/users", (req, res) => {
  const { name, email, age, password, role } = req.body;
  const sql = "INSERT INTO users (name, email, age, password, role) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, age, password, role], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ User added successfully", id: result.insertId });
  });
});


app.listen(port ,()=>{
    console.log(`server is running http://localhost${port}`)
})




//inserting data fro databases of nodejs 


app.get('/home', (req,res) =>{
  const SELECT ='select * from home';
  conn.query(insert, (err, result) =>{
    if(err)  res.status(500).json({massege:"is error"});
    res.json(result);

  })
})

app.post('/home', (req,res) =>{
  const {name, email, password, location} = req.body;
  const insert ="INSERT INTO  home (name, email, password, location VALUES(?,?,?,?)";
  conn.query(insert, [name,email, password, location], (err,result) =>{
    if(err) res.status(500).json({massege:"its error"});
    res.json(result);

  })
})
 app.put('/home', (req,res) =>{
  const {name, email, password, location} =req.body;
  const update ='update home set name=?, email=?, password=?, location=? where id=?';
  conn.query(update, [name, email, password, location,req.params.id], (err) =>{
    if(err) res.status(500).json({massege:"is error"});
    res.json({massege:'is updated'})
  })

 })

 app.delete('/home', (req,res) =>{
  const {name, email, password, location} = req.body;
  const{id} =req.params;
  const delet ='delete * form home where id=?';
  conn.query(delet,  [name, email, password, location, params.id], (err) =>{
    if(err) res.status(500).json({massege:"is error"});
    res.json({massege:"is deleted"});
  })
 })


 //iam going on this backend by using nosql or mongodconst 

  const express = require('express');
  const App = express();
  const cors = require('cors');
  const bodyParser = require('body-parser');


App.use(express);
App.use(body-Parser());
app.listen(4000, (req,res)=>{
  console.log(`server is running well http://www.localhost${4000}`)
} )



