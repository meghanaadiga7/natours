const Tour=require("../models/tourModel");
const catchAsync=require("./../utils/catchAsync");
const AppError=require("./../utils/appError");
const Booking=require("./../models/bookingModel");
const User=require("../models/userModel");

exports.getOverview=catchAsync(async(req,res,next)=>{
    const tours=await Tour.find();
    res.status(200).render("overview",{
        title:"All Tours",
        tours:tours
    })
})

exports.getTour=catchAsync(async(req,res,next)=>{
    const tour=await Tour.findOne({slug:req.params.id}).populate({
        path:"reviews",
        fields:"review rating user"
    });

    if(!tour)
        return next(new AppError("There is no tour with that name",404));

    res
    .status(200)
    .render('tour', {
      title: `${tour.name} Tour`,  
      tour
    });
});


exports.getLoginForm=catchAsync(async(req,res,next)=>{
    res.status(200).render("login",{
        title:"Login"
    })
})

exports.getSignUpForm=catchAsync(async(req,res,next)=>{
    res.status(200).render("signup",
        {
            title:"Signup"
        }
    )
})

exports.getMyDetails=catchAsync(async(req,res,next)=>{
    res.status(200).render("account",{
        title:"Account Details"
    })
})

exports.forgotPassword=catchAsync(async(req,res,next)=>{
    res.status(200).render("forgotPassword",{
        title:"Forgot Password"
    })
})

exports.resetPassword=catchAsync(async(req,res,next)=>{
    res.status(200).render("resetPassword",{
        title:"Reset Password",
        resetToken:req.params.token
    })
})

exports.getMyTours=catchAsync(async(req,res,next)=>{
    const bookings=await Booking.find({user:req.user.id});
    const tourIDs=bookings.map(el=>el.tour);
    const tours=await Tour.find({_id:{$in:tourIDs}});
    res.status(200).render("overview",{
        title:" My booked Tours",
        tours:tours
    })

})

 /*.set(
      'Content-Security-Policy',
      "default-src 'self' https://*.mapbox.com ; base-uri 'self';block-all-mixed-content;font-src 'self' https: data:;frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src https://cdnjs.cloudflare.com https://api.mapbox.com 'self' blob: ;script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests;"
    )*/