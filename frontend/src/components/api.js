import axios from "axios"

const API=axios.create({
    baseURL:"http://localhost:5001"
    //https://fsd-project-7k3k.vercel.app
})
export default API