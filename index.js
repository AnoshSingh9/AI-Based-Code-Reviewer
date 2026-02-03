const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const base = require('./db');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const gem = require('./ai');


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");

app.get("/",(req,res)=>{
    res.render("index");
})

app.get('/login',(req,res)=>{
    res.render("login")
})

app.post('/login',async (req,res)=>{
    let {email,password} = req.body;
    let data = await base.findOne({email});
    let level = data.level;
   // console.log(data)
    if(!data)
    {
        res.send("either email or password is wrong")
    }
    bcrypt.compare(password,data.password,(err,result)=>{
        if(!result)
        {
            res.send('either email or password is wrong')
        }
        else
        {
            const token = jwt.sign({
                email,
                level,
            },'secret');
            res.cookie("token",token);
            res.redirect('/main');
        }
    })
})

app.get('/signup',(req,res)=>{
    res.render("signup")
})

app.post('/signup',async (req,res)=>{
    //console.log(req.body);
    let {username,email,password,level} = req.body;
    bcrypt.genSalt(10, (err,salt)=>{
        bcrypt.hash(password,salt, async (err,hash)=>{
            const newUser = await base.create({
                username,
                email,
                password : hash,
                level,
            })
        })
    })
    console.log("New user entered");
    res.redirect('/login');
})

function isLoggedIn(req,res,next){
    if(!req.cookies.token)
    {
        res.send('Login First');
    }
    else{
        let data = jwt.verify(req.cookies.token,'secret');
        req.user = data;
        next();
    }
}

app.get('/main',isLoggedIn,(req,res)=>{
    res.render('main');
})

app.post('/result', isLoggedIn,async (req, res) => {
    //console.log(req.user);
    const resp = await gem(req.body.code,req.user.level);
    const cleanResp = resp.replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
    res.render("result", {
        result: JSON.parse(cleanResp)
    });

});


app.listen(3000,(req,res)=>{
    console.log(
        'Server is on in http://localhost:3000'
    );
})