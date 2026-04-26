const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

mongoose.connect("mongodb://localhost:27017/learnjwt")
    .then(()=> console.log("DB connected"))
    .catch(err => console.log(err));

const app = express();

app.use(cors());
app.use(express.json());



app.get("/", (req, res)=>{
    res.send("Backend running ");
});

app.post("/register", async(req, res) =>{

    console.log("REGISTER HIT");

    try{
        const {email, password} = req.body;
    
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "User already exists"});

        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            email,
            password: hashedPassword
        });

        await user.save();

        res.json({message: "User registered successfully"});
    } catch(err){
        res.status(500).json({error: err.message})
    }
});


app.post("/login", async (req, res) =>{
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "user not found"});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid"});
        }

        const token = jwt.sign(
            {id: user._id},
            "secretkey",
            {expiresIn: "1d"}
        );

        res.json({token});
    }catch(err){
        res.status(500).json({err: err.message});
    }
});

const verifyToken = (req, res, next) =>{
    const token = req.headers["authorization"];

    if(!token) return res.status(401).json({message: "No token provided"});

    try{
        const decoded = jwt.verify(token, "secretkey");
        req.user = decoded,
        next();
    }catch(err){
        res.status(401).json({message: "Invalid token"});
    }
};

app.get("/dashboard", verifyToken, (req, res) =>{
    res.json({
        message: "Welcome to dashboard",
        user: req.user
    });
});


app.listen(5000, () =>{
    console.log("Server is running on port 5000");
});
