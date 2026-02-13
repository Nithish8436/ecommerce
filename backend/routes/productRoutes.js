const express=require('express');
const router=express.Router();
const Product = require('../models/Product');

router.get('/',async(req,res)=>{
    try{
        const product=await Product.find({});
        res.json(product);
    }
    catch(error){
        res.status(500).json({message:'server ever'});
    }
});


router.get('/:id',async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id);
        if(product)
        {
            res.json(product);
        }
        else
        {
            res.status(404).json({message:'product not found'});
        }
    }
    catch(error)
    {
        res.status(500).json({message:'server error'});
    }
});

router.post('/',async(req,res)=>{
    try{
        const product=new Product({
            name:req.body.name,
            price:req.body.price,
            description:req.body.description,
            image:req.body.image,
            category:req.body.category,
            stock:req.body.stock
            
        });
    } 
    catch(error)
    {
        res.status(500).json({message:'server error'});
    }

});

module.exports=router;