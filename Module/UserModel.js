let mongoose=require('mongoose')


let userSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true})

let User=mongoose.model('students',userSchema)

module.exports= User



