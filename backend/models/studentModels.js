import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true,minlength:6},
    course:{type:String,required:true}

})
const Student = mongoose.models.Student || mongoose.model('student',studentSchema);
export default Student