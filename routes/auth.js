const express = require ('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const db =require('../db/db');

const JWT_SECRET = process.env.JWT_SECRET;

router.post('/register', async(req,res)=>{
    try{
        const{username,email,password}=req.body;

        if(!username||!email||!password){
            return res.status(400).json({
                message:'Error'
            });
        }
        
        if (password.length <6){
            return res.status(400).json({
                message:'Password can must more 6 symbols'
            });
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const stmt = db.prepare(`
            INSERT INTO users(username, email , password,role)
            VALUES (?,?,?,'user')
        `);

        const result = stmt.run(username,email,hashedPassword);

         res.status(201).json({
            message: 'registration complete',
            userId:result.lastInsertRowid
    });
        }catch(error){
            if (error.code === 'SQLITE_CONSTRAINT_UNIQUE'){
                return res.status(409).json({
                    message:'User wtih username or email already exist'
                });
            }
        }
       
    {
        console.error(error);
        res.status(500).json({message:'Server error'});
    }
});

router.post('/login', async(req,res)=>{
    try{
        const {email, password}=req.body;

        if(!email||!password){
            return res.status(400).json({
                message:'email and password must be necessarily'
            });
        }
        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

        if(!user){
            return res.status(401).json({message:'incorrect email or password'});
        }
        const isValidPassword = await bcrypt.compare(password,user.password);
        if(!isValidPassword){
            return res.status(401).json({message:'Incorrect email or password'});
        }
        const token = jwt.sign(
            {
                id:user.id,
                username:user.username,
                email:user.email,
                role:user.role
            },
            JWT_SECRET,
            {expiresIn:'24h'}
        );

        res.json({
            message:'Autorization complete',
            token:token,
            user:{
                id:user.id,
                username:user.username,
                email:user.email,
                role:user.role
            }
        });

    } catch(error){
        console.log(error);
        res.status(500).json({message:'Error server'})
    }
})

module.exports = router;