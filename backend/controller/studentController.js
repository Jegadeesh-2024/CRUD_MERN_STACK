import Student from "../models/studentModels.js";
import bcrypt from 'bcrypt'

// get :
export const getStudent = async (req, res) => {
  try {
    const getMethod = await Student.find();
    return res.json({ getMethod, message: "All Student Data" });
  } catch (error) {
    console.log(error);

    res.json({ success: false, message: "Error" });
  }
};
// post:
export const createStudent = async (req, res) => {
  try {
    const { name, password, email, course } = req.body;
    if (!name || !password || !email || !course) {
      return res.json({ success: false, message: "All fields are required" });
    }
    const hashedPassword =await bcrypt.hash(password,10)
    // const salt =await bcrypt.genSalt(10)
    const newStudent = await Student.create({ 
      name,
      email,
      course,
      password:hashedPassword
    });
    return res.json(newStudent,{ success: true, message: "User Created" });
  } catch (error) {
    console.log(error);

    res.json({ success: false, message: "Error" });
  }
};

// update:
export const updateStudent = async (req,res) => {
  try {
    const {id} = req.params;
  const updatedStudent = await Student.findByIdAndUpdate(id,req.body,{new:true});
  if (!updatedStudent) {
    return res.json({success:false,messsasge:"Student not found"})
    
  }
  res.json({success:true,message:"Student Updated"},updatedStudent)
    
  } catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"})
    
    
  }
  
}
export const deleteStudent = async (req,res) => {
  try {
    const {id} = req.params;
  const deletedStudent = await Student.findByIdAndDelete(id)
  if (!deletedStudent) {
    return res.json({sucess:false,message:"Student Not Deleted"})
    
  }
  res.json({success:true,messsage:"Student Data Deleted"},deletedStudent)
    
  } catch (error) {
    console.log(error);
    res.json({success:false,messsage:"Error"})
    
  }
  
}
export default { createStudent, getStudent,updateStudent,deleteStudent};
 
