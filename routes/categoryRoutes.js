const express = require('express');
const db = require('../db');

const router = express.Router()

router.post('/', async (req ,res )=>{
    try{
        const data = req.body;
        if(!data || !data.name || !data.priority){
            res.json({
                "success": false,
                'message': "all required data were not provided"
            })
        }
        await db.query('insert into categories (name,priority) values(?,?)',[data.name,data.priority]);
        res.json({
            "success":true,
            "message": "Category updated"
        })
    }catch(err){
        res.json({
            "success":false,
            "message":err.message
        })
    }
});

router.get('/', async (req,res)=>{
    try{
        const [data] = await db.query('select * from categories')
        if(data.length === 0){
            res.json({
            "success":false,
            "message":"Category does not exist."
            })
        };
        res.json({
            "success":true,
            "data": data
        })
    }catch(err){
        res.json({
            "success":false,
            "message":err.message
        })
    }
})

router.put('/:id' ,async (req,res)=>{
    try{
        const id = req.params.id;
        const {name, priority} = req.body
        const [categories] = await db.query('select * from categories');
        const category = categories.find(cat => cat.id === id);
        if(!category){
            res.json({
                "success":false,
                "message":"Category not found"
            })
        }
        await db.query('UPDATE categories set name = ? where id = ?',[name,id]);
        await db.query('UPDATE categories set priority = ? where id = ?',[priority,id]);
        res.json({
            "success":true,
            "message":"Category updated"
        })
    }catch(err){
        res.json({
            "success":false,
            "message":err.message
        })
    }
})

module.exports=router;