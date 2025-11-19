const StudentSchema = require('../Schema/StudentSchema')

const multer = require('multer')
const storage = multer.diskStorage({
     destination:function(req,res,cb){
        cb(null,'./uploads')
    },
    filename:function(req,file,cb){
        cb(null,file.originalname)
    }
})
const uploads = multer({storage:storage}).single("image")

const addstudent = ((req, res) => {
    let student = StudentSchema({
        Name: req.body.Name,
        Email: req.body.Email,
        Department: req.body.Department,
        ContactNo: req.body.ContactNo,
        image:req.file
    })
    student.save()
        .then((result) => {
            res.json({
                message: "Added student",
                data: result
            })
        })
        .catch((error) => {
            res.json({
                message: "Error in adding student",
                error: error
            })
        })
})

const viewallStudent = ((req, res) => {
    StudentSchema.find()
        .then((result) => {
            res.json({
                message: "View all students",
                data: result
            })
        })
        .catch((error) => {
            res.json({
                message: "error in view students",
                error: error
            })
        })
})
const viewonestudent = ((req, res) => {
    StudentSchema.findById({ _id: req.params.id })
        .then((result) => {
            res.json({
                message: "View one student",
                data: result
            })
        })
        .catch((error) => {
            res.json({
                message: "error in view student",
                error: error
            })
        })
})
const editStudent = ((req, res) => {
    StudentSchema.findByIdAndUpdate({ _id: req.params.id }, {
        Name: req.body.Name,
        Email: req.body.Email,
        Department: req.body.Department,
        ContactNo: req.body.ContactNo
    }, { new: true })
        .then((result) => {
            res.json({
                message: "Edited student",
                data: result
            })
        })
        .catch((error)=>{
            res.json({
                message:"error in editing",
                error:error
            })
        })
})

const deleteStudent = ((req,res)=>{
    StudentSchema.findByIdAndDelete({_id:req.params.id})
    .then((result)=>{
         res.json({
                message: "Deleted student successfully",
                data: result
            })
    })
    .catch((error)=>{
        res.json({
            message:"error in deleteing student",
            error:error
        })
    })
})
module.exports = { addstudent, viewallStudent, viewonestudent, editStudent,deleteStudent,uploads }