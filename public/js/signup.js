import axios from "axios";
import { showAlert } from "./alert";

export const signup=async({name,email,password,passwordConfirm})=>{
    try{
        const result=await axios({
            method:"POST",
            url:"http://127.0.0.1:8000/api/v1/users/signup",
            data:{
                name:name,
                email:email,
                password:password,
                passwordConfirm:passwordConfirm,
            }
        })
        if(result.data.stat==="success"){
                showAlert("success","Signed up");
                location.assign("/");            
    }
}catch(err){
    console.log(err.response.data.message);
    showAlert("error",err.response.data.message);
}
}
