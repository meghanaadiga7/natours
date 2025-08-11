const AppError = require("../utils/appError");

const handleCastErrorDB=(err)=>{
    const message=`Invalid ${err.path}:${err.value} `;
    return new AppError(message,400);
}

const handleDuplicateFields=(err)=>{
    const message=`This email already exists.Please log in or enter a new email`;
    return new AppError(message,400);
}

const handleValidationError=(err)=>{
    const errors=Object.values(err.errors).map(el=>el.message).join(". ");
    const message=`Invalid input data.${errors}`;
    return new AppError(message,400);
}

const handleJWTError=()=>new AppError("Invalid Token.Please login again",401);

const handleJWTExpired=()=>new AppError("JWT Expired. Please login again",401);

const sendErrDev=(err,req,res)=>{
    if(req.originalUrl.startsWith("/api")){
        return res.status(err.statusCode).json({
        stat:err.status,
        message:err.message,
        stack:err.stack,
        error:err
    })
}
 return res.status(err.statusCode).render("error",{
        title:"Something went wrong!!",
        msg:err.message
    })
}

const sendErrProd=(err,req,res)=>{
    if(req.originalUrl.startsWith("/api")){
        if(err.isOperational){
            return res.status(err.statusCode).json({
            stat:err.status,
            message:err.message
            })
        }else{
            console.error("ERROR💥💥",err);
            return res.status(500).json({
                stat:"error",
                message:"Something went wrong!!!"
        })
    }
}else{
    if(err.isOperational){
            return res.status(err.statusCode).render("error",{
                title:"Something went wrong!",
                msg:err.message
            })
        }else{
            console.error("ERROR💥💥",err);
            return res.status(err.statusCode).render("error",{
                title:"Something went wrong!",
                msg:"Please try again later"})
}
}
}

module.exports=(err,req,res,next)=>{
    err.statusCode=err.statusCode||500;
    err.status=err.status || "error";
    if(process.env.NODE_ENV==="development")
        sendErrDev(err,req,res)
    else if(process.env.NODE_ENV.trim()==="production"){
        let error = {...err,message:err.message};
        if(err.name =="CastError")
            error=handleCastErrorDB(error);
        if(err.code===11000)
            error=handleDuplicateFields(error);
        if(`${err["_message"]}`.includes("alidation failed"))
             error=handleValidationError(error);
        if(err.name==="JsonWebTokenError")
            error=handleJWTError();
        if(err.name==="TokenExpiredError")
            error=handleJWTExpired(); 
        sendErrProd(error,req,res);
    }
}