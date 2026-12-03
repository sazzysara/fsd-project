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
module.exports={getUsers,getUserById}