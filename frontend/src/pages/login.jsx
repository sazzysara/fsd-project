import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode"
import API from "../components/api"

function Login() {
  //const blah blah
  {/* const[email,setEmail]=useState("");
  const[pass,setPass]=useState("");
  function Print(){
    console.log("Printing the print function")
    console.log(email,pass)
    */}
    const navigate=useNavigate();
    const[logindata,setLogindata]=useState( {
        email:"",
        password:""
    });
    const location=useLocation();
    const registerdata=location.state

    const handlesubmit=async(e)=> {
        e.preventDefault();
    {/*    console.log("Login Page")
        // console.log(formdata.username)
        // console.log(formdata.password)
        console.log("login data",logindata)
        console.log("register data",registerdata)
        {/*alert("Login Successful")
        navigate("/Dashboard",{
            state:logindata
        }) //
        if(registerdata.name===logindata.username && registerdata.password===logindata.password ){
            console.log("successful")
            navigate("/Dashboard",{
              state: logindata
            })
        }else{
          console.log("not valid")
        }
        */}
    try{
        const response=await API.post("/api/auth/login",logindata)
        if(response.data.success===true){
          localStorage.setItem("token", response.data.token)
          const decode=jwtDecode(response.data.token)
          if(decode.role==="admin"){
            alert("Login successful")
            navigate("/admin/adminDashboard",{state:response.data.ldata})
          }
          else{
            alert("Login successful")
            navigate("/dashboard",{state:response.data.ldata})
          }
        }
    }
    catch(error){
      console.log(error.response.data)
    }

     
    }
    function handlechange(e) {
    setLogindata({
        ...logindata,
        [e.target.name]:e.target.value
    });
    }
    function Print(){
        console.log(logindata)
    }
return (

  <>
  {/*
    <div className="text-blue-500 text-5xl font-bold">HI</div>
    <input type="text" required placeholder="Enter your email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
    <input type="password" required placeholder="Enter your password" name="password" value={pass} onChange={(e)=>setPass(e.target.value)}></input>
    <button type="submit" onClick={()=>console.log(email,pass)}>Submit</button>
    <button type="submit" onClick={()=>Print()}>submit</button>
  */}

  <form onSubmit={handlesubmit}>
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-10 border border-purple-200 flex flex-col justify-center items-center gap-5">

        <h1 className="text-3xl font-bold text-purple-700">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-sm">
          Login to your account
        </p>

        <div className="w-full">
          <label className="font-semibold text-gray-700 block mb-2">
            Email
          </label>

          <input
            type="email"
            required
            id="email"
            placeholder="Enter your email"
            name="email"
            onChange={handlechange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
        </div>

        <div className="w-full">
          <label className="font-semibold text-gray-700 block mb-2">
            Password
          </label>

          <input
            type="password"
            required
            placeholder="Enter your password"
            name="password"
            onChange={handlechange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 active:scale-95 transition duration-200 shadow-lg"
        >
          Login
        </button>

      </div>

    </div>
  </form>
  </>
);
    

}
export default Login;