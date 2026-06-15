const express = require('express');
const router = express.Router();

const Name = require('../models/Name');

router.post("/", async(req, res)=>{
    try{
        const newName = new Name({
            name: req.body.name
        });
        await newName.save();
        res.status(201).json(newName);
    }catch(error){
        res.status(500).json({ error: error.message});
    }
});

router.get("/", async(req, res)=>{
    try{
        const names = await Name.find();
        res.json(names);

    }catch(error){ res.status(500).json({ 
        error: error.message});
    }
});

module.exports = router;
