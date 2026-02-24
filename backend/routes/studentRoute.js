import express from 'express'
import { createStudent, deleteStudent, getStudent, updateStudent } from '../controller/studentController.js'

const studentRouter = express.Router();
studentRouter.post("/create",createStudent)
studentRouter.get('/',getStudent)
studentRouter.put('/update/:id',updateStudent)
studentRouter.delete('/delete/:id',deleteStudent)


export default studentRouter