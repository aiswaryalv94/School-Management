const express = require('express')
const app = express()
PORT = 3020

const cors = require('cors')
const bodyParser= require('body-parser')
const database = require('../Server/Database')
const router = require('./Router')
app.use(cors())
app.use(bodyParser.json())
app.use('/',router)
app.use('/uploads',express.static(`${__dirname}/uploads`))

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
    
})