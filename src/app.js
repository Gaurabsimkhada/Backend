const express = require('express');
const mydataModel  = require('./models/my.model')

const app = express();

app.use(express.json());

app.post('/mydata',async (req,res) => {
    const data = req.body;
    await mydataModel.create({
        Name:data.Name,
        Phone:data.Phone
    })

    res.status(200).json({
        Message:"Data post successfully",
        data : data
    })
})

app.get('/mydata',async (req,res) => {
    const data = await mydataModel.find();
    res.status(201).json({
        Message:"Data post successfully",
        data : data
    })
})


app.delete('/mydata/:id',async (req,res) => {
    const id = req.params.id;
    const data = await mydataModel.findOneAndDelete({
        _id : id
    })
    res.status(201).json({
        Message:"Data deleted successfully",
        data : data
    })
   
})

app.patch('/mydata/:id',async (req,res) => {
    const id = req.params.id;
    const Name =  req.body.Name;
    const data = await mydataModel.findOneAndUpdate({
        _id : id
    },
    {
        Name: Name
    })
    res.status(201).json({
        Message:"data updated successfully",
    })
})
module.exports = app;