const stripe=require("stripe")(process.env.STRIPE_SECRET_KEY);
const Tour=require("./../models/tourModel");
const catchAsync=require("./../utils/catchAsync");
const AppError=require("./../utils/appError");
const Booking=require("../models/bookingModel");
const handlerFactory=require("./handlerFactory");

exports.getCheckoutSession=catchAsync(async(req,res,next)=>{
    const tour=await Tour.findById(req.params.tourID);

    const session=await stripe.checkout.sessions.create({
        payment_method_types:["card"],
        success_url:`${req.protocol}://${req.get("host")}/?tour=${req.params.tourID}&user=${req.user.id}&price=${tour.price}`,
        cancel_url:`${req.protocol}://${req.get("host")}/tours/${tour.slug}`,
        customer_email:req.user.email,
        client_reference_id:req.params.tourID,
        line_items:
        [
            {
                price_data: {
                currency: 'usd',
                unit_amount: tour.price*100,
                product_data: {
                    name: `${tour.name} Tour`,
                    description: tour.summary,
                    images: ['https://example.com/t-shirt.png'],
                },
            },
            quantity: 1,
            }
        ],
        mode:"payment"
    })

    res.status(200).json({
        stat:"success",
        session
    })
})

exports.createBookingCheckout=catchAsync(async(req,res,next)=>{
    //Temporary cuz its unsecure and can make bookings without paying
    const {tour,user,price}=req.query;
    if(!tour && !user && !price)
        return next();
    await Booking.create({tour,user,price});
    res.redirect(req.originalUrl.split("?")[0]);
    next();
})

exports.getAllBookings=handlerFactory.getAll(Booking);

exports.createBooking=handlerFactory.createOne(Booking);

exports.getABooking=handlerFactory.getOne(Booking);

exports.deleteBookings=handlerFactory.deleteOne(Booking);

exports.updateBookings=handlerFactory.updateOne(Booking);