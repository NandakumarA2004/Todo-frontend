import axios from "axios";

let api = axios.create({
    baseURL:"https://todo-be-k7g1.onrender.com"
})

export const getData = async()=>{
    return await api.get("/todo")
}

export const postData = async (addData) =>{
  return await api.post('/todo',addData)
}

