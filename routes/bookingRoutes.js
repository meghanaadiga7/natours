const express=require("express");
const authController=require("./../controllers/authController");
const bookingController=require("./../controllers/bookingController");

const router=express.Router();

router.use(authController.protect);

router.get("/checkout-session/:tourID",bookingController.getCheckoutSession)

router.use(authController.restrictTo("admin","lead-guide"));

router.route("/").get(bookingController.getAllBookings).post(bookingController.createBooking);
router.route("/:id").get(bookingController.getABooking).patch(bookingController.updateBookings).delete(bookingController.deleteBookings);

module.exports=router;