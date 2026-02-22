const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const jwt = require('jsonwebtoken')

const router = express.Router()

const secretKey = process.env.JWT_SECRET_KEY

router.post('/register', async (req,res)=>{
    try{
        const {name,email,password,role} = req.body;
        const pass_hash = await bcrypt.hash(password,10);

        await db.query('insert into users (name,email,password_hash,role) values (?,?,?,?)',
            [name,email,pass_hash,role]
        )

        res.json({
            "success":true,
            'message': "user registered successfully"
        })
    }catch(err){
        res.json({
             "success" : false , 
             "message" : err.message
        })
    }
})

router.post('/login', async (req,res)=>{
    try{
        const {email,password}= req.body;

        const [users] = await db.query('select * from users where email =?',[email]);
        const user = users[0]

        const isMatch = bcrypt.compare(user.password_hash, password);

        if(!isMatch){
            res.json({
                "success":false,
                "message": "Invalid Password or Email"
            })
        };

        req.user={
            'id': user.id,
            'email': user.email,
            'role': user.role
        }
        const token = jwt.sign(
            req.user,
            secretKey,
            {'expiresIn':'1d'}
        )

        res.json({
            "success" :true,
            "token" : token
        })

    }catch(err){
        res.json({
            "success":false,
            "message":err.message
        })
    }

})

router.get('/profile', async (req,res) =>{
    try{
        const header = req.headers.authorization
        if(!header){
            res.json({
                "success":false,
                "message":"Auth header not found"
            })
        }
        const token = header.split('Bearer ')[1]
        const user = jwt.decode(token,secretKey)
        
        const [user_data] = await db.query('select id,name,email,role from users where email =?',[user.email]);
    
        res.json({
            "success":true,
            "data": user_data
        })
        
    }catch (err){
        res.json({
            "success":false,
            "message" :err.message
        })
    }
})

router.post('/logout', async (req,res)=>{
    try{
        const header = req.headers.authorization
        if(!header){
            res.json({
                "success":false,
                "message":"Auth header not found"
            })
        }
        const token = header.split('Bearer ')[1]
        const user = jwt.decode(token,secretKey)
        
        if(!user){
            res.json({
                'success':false,
                "message":"user data not found"
            })
        }
        await db.query('delete from users where email = ?',[user.email])

        res.json({
            "success" : true,
            "message": "Logged out successfully"
        })
    }catch(err){
        res.json({
            "success":false,
            "message": err.message
        })
    }
})


module.exports=router;