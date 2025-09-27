const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.get('/',(req,res) => {
    res.send('App is running ... ');
})

connectDB().then(()=>{
    app.listen(PORT);
}).catch((err) => {
    console.error(err);
})