import axios from "axios";
export const resiter = ({userName,lastName,email,password})=>{
    try {
        const reqUrI = "http://localhost:4000/user/register"
        const reqPayload = {userName,lastName,email,password}
        const response = axios.post(reqUrI,reqPayload)
        return response
    } catch (error) {
        console.log(error)
    }
}
export const getUser = ()=>{
    try {
        const reqUrl = "http://localhost:4000/user/all"
        const response = axios.get(reqUrl)
        return response
    } catch (error) {
        console.log(error)
    }
}