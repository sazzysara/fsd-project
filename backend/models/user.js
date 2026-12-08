const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:[3,"Name should be minimum 3 char"]
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true,
        min:[18,"Age should be greater than 18"]
    },
    role: {
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports=mongoose.model("User",userSchema);