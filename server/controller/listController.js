const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/local")
.then(()=> console.log("Connected to DB"))
.catch((err)=> console.log("Couldn't connect to DB", err));

const itemSchema = new mongoose.Schema({
    title: String,
    body: String
},{ versionKey: false });

const Item = mongoose.model("item",itemSchema);

async function getAllItems(req,res){
    try{
        const itemData = await Item.find();
        res.status(200).json({itemData});
    }catch(err){
        res.status(500).json({err: "Internal server problem"});
    }
};

async function getItemById(req,res){
    try{
        const item = await Item.findById(req.params.id);
        if(!item) return res.status(404).json({error: "Item not found"});
        res.status(200).json({item});
    }catch(err){
        res.status(500).json({err: "Internal server problem"});
    }
};

async function createItem(req,res){
    try{
        const {title, body} = req.body;

        if(!title.trim()) return res.status(404).json({error: "There is no title, write a title"});
        const newItemData = {title, body: body || ""};
    
        const newItem = new Item(newItemData);
        await newItem.save();

        res.status(201).json({msg: "Item created successfully", newItem});
    }catch(err){
        res.status(500).json({err: "Internal server problem"});
    }
};

async function updateItem(req,res){
    try{
        const {newTitle, newBody} = req.body;
        if(!newTitle && !newBody) res.status(404).json({error: "Write a new title or a new body for your item to be updated"});
        const item = await Item.findByIdAndUpdate(req.params.id,{title: newTitle, body: newBody});
        if(!item) return res.status(404).json({error: "Item not found"});

        const updatedItem = await Item.findById(req.params.id);
    
        res.status(200).json({msg:"item updated successfully", updatedItem});
    }catch(err){
        res.status(500).json({err: "Internal server problem"});
    }
};

async function deleteItem(req,res){
    try{
        const item = await Item.findByIdAndDelete(req.params.id);
        if(!item) return res.status(404).json({error: "Item not found"});

        res.status(200).json({msg:"Item deleted successfully"});
    }catch(err){
        res.status(500).json({err: "Internal server problem"});
    }
};

module.exports = {getAllItems,getItemById,createItem,updateItem,deleteItem};