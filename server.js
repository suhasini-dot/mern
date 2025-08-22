const express=require('express');
const dotenv=require('dotenv');
const mongoose=require('mongoose');
const app=express();
dotenv.config();
const port=5000

app.get('/',function(req,res){
    res.send("heyy");
})
app.get('/home',function(req,res){
    res.send("this is home page");
})
app.listen(port,async function(){
    console.log(`this server is running on ${port}`);
});

