const express = require('express');
const app = express();
const port =3000;
const mysql =require('mysql2');
app.use(express.json());


const courses= [
{
id:3,
name:'js',
credit:10,

}
]

const students =[
 {
    id:3,
    cid:3,
    name:"smau",
    age:34   
   
 }
]

app.get('/' ,(req,res) =>{
    res.send('well come')
});

app.get('/courses' ,(req,res) =>{
    res.send(courses)
});


app.get('/students' ,(req,res) =>{
    res.send(students)
});


//connection for database


 const conn = mysql.createConnection({
   host: "localhost",
   user: "root", // your MySQL username
   password: "", // your MySQL password (if any)
   database: "school_dt", // must exist in MySQL
 });
 

// ✅ 2. Connect and Log
conn.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
  console.log("MySQL Connected!");
});


app.get('/users', (req, res) =>{
    const sql ='SELECT * FROM users';
    conn.query(sql, (err,result)=>{
        if(err){
            console.log("error")
        }
        res.json(result)
    })
  
} );


app.listen(port ,()=>{
    console.log(`server is running http://localhost${port}`)
})
