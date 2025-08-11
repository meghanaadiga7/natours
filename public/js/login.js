import axios from "axios";
import { showAlert } from "./alert";

export const login=async(email,password)=>{
    try{
    const result=await axios({
        method:"POST",
        url:"http://127.0.0.1:8000/api/v1/users/login",
        data:{
            email:email,
            password:password
        }
    })
    if(result.data.stat==="success"){
        showAlert("success","Logged in Successfully");
        location.assign("/"); 
    }
}catch(err){
    showAlert("error",err.response.data.message);
}
}

export const logout=async()=>{
    try{
        const result=await axios("http://127.0.0.1:8000/api/v1/users/logout");
        if(result.data.stat==="success")
            location.assign("/");
    }catch(err){
        console.log(err.response);
        showAlert("error","Error logging out.Try again!");
    }
}
