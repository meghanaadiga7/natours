import axios from "axios";
import { showAlert } from "./alert";

export const forgotPassword=async(email)=>{
    try{
        const result=await axios({
        method:"POST",
        url:"http://127.0.0.1:8000/api/v1/users/forgotPassword",
        data:{
            email:email,
        }
    })
    if(result.data.stat==="success"){
        showAlert("success","Please check your inbox to reset password");
        location.assign("/"); 
    }
    }catch(err){
         showAlert("error",err.response.data.message);
    }
}

export const updatePassword=async(resetToken,newPassword,confirmPassword)=>{
    try{
        const result=await axios({
        method:"PATCH",
        url:`http://127.0.0.1:8000/api/v1/users/resetPassword/${resetToken}`,
        data:{
            password:newPassword,
            passwordConfirm:confirmPassword
        }
    })
    if(result.data.stat==="success"){
        showAlert("success","Successfully updated password");
        location.assign("/"); 
    }
    }catch(err){
        showAlert("error",err.response.data.message);
    }
}
