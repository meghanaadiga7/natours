const express=require("express");
const path=require("path");
const rateLimit=require("express-rate-limit");
const helmet=require("helmet");
const mongoSanitize=require("express-mongo-sanitize");
const xss=require("xss-clean");
const hpp=require("hpp");
const cookieParser=require("cookie-parser");

const viewRouter=require("./routes/viewRouter");
const tourRouter=require("./routes/tourRoutes");
const userRouter=require("./routes/userRoutes");
const reviewRouter=require("./routes/reviewRoutes");
const bookingRouter=require("./routes/bookingRoutes");
const AppError=require("./utils/appError");
const globalErrorHandler=require("./controllers/errController");

const app=express();

app.set("view engine","pug");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

//Set security headers
//app.use(helmet( {contentSecurityPolicy: false }))


//Limit requests
const limiter=rateLimit({
   max:100,
   windowMs:60*60*1000,
   message:"Too many requests from this IP. Please try again in an hour"
})

app.use("/api",limiter);


//Body parser
app.use(express.json({ limit:"10kb"}));
app.use(express.urlencoded({extended:true,limit:"10kb"}));
app.use(cookieParser());

//Data Sanitization against NoSQL query injection
app.use(mongoSanitize());

//Data Sanitization against XSS
app.use(xss());

//Prevent parameter pollution
app.use(hpp({whitelist:["duration","ratingsAverage","ratingsQuantity","maxGroupSize","difficulty","price"]}));

//Routes
app.use("/",viewRouter);
app.use("/api/v1/tours",tourRouter);
app.use("/api/v1/users",userRouter);
app.use("/api/v1/reviews",reviewRouter);
app.use("/api/v1/bookings",bookingRouter);

app.all("*",(req,res,next)=>{
   next(new AppError(`Can't find ${req.originalUrl} on this server`,404));
})

app.use(globalErrorHandler);


module.exports=app;


