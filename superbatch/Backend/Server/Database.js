const mongoose = require('mongoose')
mongoose.connect("mongodb://localhost:27017/superbatch")

const database = mongoose.connection
database.on('error',(error)=>{
    console.log(error);
    
})
database.once('open',()=>{
    console.log("Database connected");
    
})
module.exports = database