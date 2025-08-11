const crypto=require("crypto");
const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const validator=require("validator");

const userSchema=new mongoose.Schema({
name:{
    type:String,
    required:[true,"Please provide an Username "],
    trim:true
},
email:{
    type:String,
    required:[true,"Please provide an Email"],
    unique:true,
    trim:true,
    lowercase:true,
    validate:[validator.isEmail,"Please provide a valid email"]
},
role:{
    type:String, 
    enum:["admin","user","guide","lead-guide"],
    default:"user"
},
password:{
    type:String,
    required:[true,"Please provide a password"],
    minlength:8,
    select:false
},
passwordConfirm:{
    type:String,
    required:[true,"Please confirm your password"],
    validate:{
        //This works only on CREATE & SAVE!!!
        validator: function(el){
            return el===this.password;
        },
        message:"Passwords are not the same!!"
    }
},
passwordChangeAt:Date,
passwordResetToken:String,
passwordTokenExpires:Date,
photo:{
    type:"String",
    default:"default.jpg"
},
active:{
    type:Boolean,
    default:true,
    select:false
}
})

userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        return next();
    }
    this.password=await bcrypt.hash(this.password,12);
    this.passwordConfirm=undefined;
    next();
})

userSchema.pre(/^find/,function(next){
    this.find({active:{$ne:false}});
    next();
})

userSchema.pre("save",function(next){
    if(!this.isModified("password")|| this.isNew)
        return next();
    this.passwordChangeAt=Date.now()-1000;
    next();
})

userSchema.methods.correctPassword=async function(candidatePassword,userPassword){
    return await bcrypt.compare(candidatePassword,userPassword);
}

userSchema.methods.changePasswordAfter=function(JWTTimestamp){
    if(this.passwordChangeAt){
        const changedTimeStamp=parseInt(this.passwordChangeAt.getTime()/1000,10);
        return JWTTimestamp<changedTimeStamp;
    }
    return false;
}

userSchema.methods.createPasswordResetToken=function(){
const resetToken=crypto.randomBytes(32).toString("hex");
this.passwordResetToken=crypto.createHash("sha256").update(resetToken).digest("hex");
this.passwordTokenExpires=Date.now() + 10*60*1000;
return resetToken;
}

const User=mongoose.model("User",userSchema);

module.exports=User;