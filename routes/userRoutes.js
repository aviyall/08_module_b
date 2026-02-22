const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req ,res) =>{
    try{
        const [data] = await db.query('select * from users');
        if(!data){
            res.json({
                "success":false,
                'message': "no users found"
            })
        }
        res.json({
            'success':true,
            "data" : data
        })
    }catch(err){
        res.json({
            "success":false,
            'message':err.message
        })
    }
});

router.get('/:id' ,async (req,res)=>{
    try{
        const id = req.params.id;
        const [data] = await db.query('select * from users where id = ?',[id]);
        if(!data){
            res.json({
                "success":false,
                'message': "no users found"
            })
        }
        res.json({
            'success':true,
            "data" : data
        })
    }catch(err){
        res.json({
            "success":false,
            'message':err.message
        })
    }
})



module.exports=router;