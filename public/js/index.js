import "@babel/polyfill"
import { displayMap } from "./mapbox";
import {login,logout} from "./login";
import {signup} from "./signup";
import { updateSettings } from "./updateSettings";
import { forgotPassword } from "./resetPassword";
import { updatePassword } from "./resetPassword";
import {bookTour} from "./stripe";

const mapBox=document.getElementById("map");

if(mapBox){
    const locations=JSON.parse(mapBox.dataset.locations);
    displayMap(locations);
}

const loginForm=document.querySelector(".login");

if(loginForm){
loginForm.addEventListener('submit',e=>{
    e.preventDefault();
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    login(email,password);
})
}

const signupForm=document.querySelector(".signup");

if(signupForm){
signupForm.addEventListener("submit",e=>{
    e.preventDefault();
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const passwordConfirm=document.getElementById("passwordConfirm").value;
    signup({name,email,password,passwordConfirm});
})
}

const logoutBtn=document.querySelector(".logout");

if(logoutBtn){
    logoutBtn.addEventListener("click",e=>{
        e.preventDefault();
        logout();
    });
}

const accountButton=document.querySelector(".update--account");

if(accountButton){
    accountButton.addEventListener("click",e=>{
        e.preventDefault();
        const form=new FormData();
        form.append("name",document.getElementById("name").value);
        form.append("email",document.getElementById("email").value);
        form.append("photo",document.getElementById("photo").files[0]);
        updateSettings(form,"Data");
    });
}

const passwordButton=document.querySelector(".form-user-password");

if(passwordButton){
    passwordButton.addEventListener("submit",async e=>{
        e.preventDefault();
        document.querySelector(".btn-save-password").textContent="Updating...";

        const currentPassword=document.getElementById("password-current").value;
        const password=document.getElementById("password").value;
        const passwordConfirm=document.getElementById("password-confirm").value;
        
        await updateSettings({currentPassword,password,passwordConfirm},"Password");
        
        document.querySelector(".btn-save-password").textContent="Save password";
        document.getElementById("password-current").value="";
        document.getElementById("password").value="";
        document.getElementById("password-confirm").value="";
    })
}

const forgotPasswordBtn=document.querySelector(".forgotPassword");
if(forgotPasswordBtn){
    forgotPasswordBtn.addEventListener("click",e=>{
        e.preventDefault();
        e.target.textContent="Loading...";
        const email=document.getElementById("emailForgot").value;
        forgotPassword(email);
    })
}

const updatePasswordBtn=document.querySelector(".updatePassword");
if(updatePasswordBtn){
    updatePasswordBtn.addEventListener("click",e=>{
        e.preventDefault();
        const newPassword=document.getElementById("newPassword").value;
        const confirmPassword=document.getElementById("confirmPassword").value;
        const resetToken=updatePasswordBtn.dataset.token;
        updatePassword(resetToken,newPassword,confirmPassword);
    })
}

const bookBtn=document.getElementById("book-tour");
if(bookBtn){
    bookBtn.addEventListener("click",e=>{
        e.target.textContent="Processing...";
        const tourId=e.target.dataset.tourId;
        bookTour(tourId);
    })
}