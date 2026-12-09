import { useEffect, useState } from "react"
import API from "../../components/FormSchema/api"

function userDetails() {
    const[userdata,setUserdata]=useState([])
        useEffect(()=>{
            const getdata=async ()=>{
                try{
                    const token = localStorage.getItem("token")
                    const response=await API.get("/api/users/getusers")
                      headers:{
                      Authorization: `Bearer ${token}`  
                 }
                    if(response.data.success){
                        setUserdata(response.data.data)
                    }
                    else{
                        console.log("data not stored")
                    }
                }catch(error){
                    console.error(error.response.data)
                }
            };
        getdata();
        },[])
    return ( 
        <div>
            <thead>
                <th>S.no</th>
                <th>id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
            </thead>
            <tbody>
                {userdata.map((user,index)=>(
                <tr key={user._id}>
                    <td>{index+1}</td>
                    <td>{user._id}</td>
                    <td>{user.name} </td>
                    <td>{user.email} </td>
                    <td>{user.age} </td>
                    <td onClick={()=>handledelete(user._id)}>Delete</td>

                </tr>
                ))}
            </tbody>
        </div>
     );
}

export default userDetails;
