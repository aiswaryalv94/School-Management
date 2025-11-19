const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({
    Name: {type: String, required: true},
    Email: {type: String, required: true, unique:true},
    Department:{type: String, required: true},
    ContactNo:{type:String,required: true},
    image:{type:Object}
})

module.exports = mongoose.model('Student', StudentSchema);