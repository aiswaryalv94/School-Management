const express = require('express')
const router= express.Router()

const StudentController = require('../Controller/StudentController')

router.post('/addstudent',StudentController.uploads,StudentController.addstudent)
router.post('/viewallstudents',StudentController.viewallStudent)
router.post('/viewonestudent/:id',StudentController.viewonestudent)
router.post('/editstudent/:id',StudentController.uploads,StudentController.editStudent)
router.post('/deletestudent/:id',StudentController.deleteStudent)

module.exports=router