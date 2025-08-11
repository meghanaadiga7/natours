import axios from "axios";
import { showAlert } from "./alert";


export const updateSettings=async(data,type)=>{
    try{
    const updatedUser=await axios({
        method:"PATCH",
        url:`http://127.0.0.1:8000/api/v1/users/${type === "Password" ? "updateMyPassword" : "updateMe"}`,
        data:data
    })
    if(updatedUser.data.stat=="success"){
        showAlert("success",`${type} updated successfully`)
        location.reload();
    }
}catch(err){
    showAlert("error",err.response.data.message);
}
}