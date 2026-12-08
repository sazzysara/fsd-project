const getUsers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Data fetching failed"
        })
    }
}
const getUserById = async(req,res)=>{
    try{
        const userdata=await User.findById().select("-password")

        res.status(200).json({
            success: true,
            message: "User data fetched Successfully",
            data: userdata
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updateuserprofile=async(req,res,next)=>{
    try{
        const{name,email,age}=req.body;
        const update={}
    if(id=== undefined){
        return res.status(400).json({
            success:false,
            message:"need id to update"
        })
    }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"Invalid fields"
        })
    }

       const updateuser=await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new:true,
                newvalidators:true
            }
       ).select("-password")

    if(!updateuser){
        return res.statuse(400).json({
            success:false,
            message:"No updated user"
        })
    }
    res.status(400).json({
        success:true,
        message:"Data updated",
        data:updateuser
    })
    }catch(error){
        next(error)
    }
}
module.exports={getUsers,getUserById,updateuserprofile}