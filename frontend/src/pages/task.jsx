import { useState } from "react";

function Task(){
    const[task,setTask]=useState("")
    const[tasklist,setTaskList]=useState([])

    const handlesubmit=async(e)=> {
        e.preventDefault();
    }
function handlechange(e) {
    setTask({
        [e.target.task]:e.target.value
    });
    }

    return ( 
       <form onSubmit={handlesubmit}>
         <div>
            <label>Enter your task</label>
            <input type="text"  placeholder="Task" name="task"  onChange={handlechange}></input>
            <button type="submit" >submit</button>
        </div>
       </form>
     );
}

export default Task;