const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "mysql123",
    database: "seamless_travel"
});

db.connect((err) => {
    if (err) {
        console.log("MySQL Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.post("/register", (req, res) => {

    const { fullname, email, password } = req.body;

    const sql =
    "INSERT INTO users(fullname,email,password) VALUES (?,?,?)";

    db.query(sql,
        [fullname,email,password],
        (err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"User Registered Successfully"
        });

    });
});
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
    "SELECT * FROM users WHERE email=? AND password=?";

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {

                res.json({
                    success: true,
                    message: "Login Successful"
                });

            } else {

                res.json({
                    success: false,
                    message: "Invalid Email or Password"
                });

            }

        }
    );

});
app.post("/book", (req, res) => {

    const { fullname, destination, amount } = req.body;

    const sql =
    "INSERT INTO bookings(fullname,destination,amount) VALUES (?,?,?)";

    db.query(
        sql,
        [fullname,destination,amount],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Booking Successful"
            });

        }
    );

});
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});