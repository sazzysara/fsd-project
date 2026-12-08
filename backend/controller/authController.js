const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body

        // if(!name || !password || !email || !age){
           // return res.status(400).json({
             //   success:false,
               // message:"all fields are required"
    //}) this is not possible as we gave required true in user.js


        const extinguser=await User.findOne({email})
        if(extinguser){
            return res.status(409).json({
                success :false,
                message:"email already exist",
                data: email
            })
        }
    
        const hasedpassword = await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password:hasedpassword,
            age
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        
        if(error.name==="ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if(error.code===11000){
            return res.status(400).json({
                success:false,
                message:"Email already existed"
            })
        }
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

const loginUser =async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not found"
            })
        }
        const validpassword =await bcrypt.compare(password,user.password)
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message: "Password not matched"
            })
        }
        const token=jwt.sign({
            id:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,{
            expiresIn: "7d"
        }
    )

        return res.status(200).json({
            success:true,
            message:"Login Successfully",
            token:token,
            ldata :{
            name:user.name,
            email:user.email,
            id:user._id,
            age:user.age
            }
        })
    }
    catch(error) {
    next(error)
}
}


module.exports = {registerUser, loginUser}