import axios from "axios";
const stripe = Stripe("pk_test_51RttYdDh3ICzLpSNuNEoh6hRlrOziGixFM3X29CBMfz1jmaX9EfUjikabMbmxmg4tHzcSGVe2oc31W7ifQ66hXKW00NSYVJpzQ");
import { showAlert } from "./alert";

export const bookTour=async (tourId)=>{
    try{
    const session=await axios({method:"GET",url:`http://127.0.0.1:8000/api/v1/bookings/checkout-session/${tourId}`});
    await stripe.redirectToCheckout({
        sessionId:session.data.session.id
    })
    }catch(err){
        console.log(err);
        showAlert("error",err);
    }
}