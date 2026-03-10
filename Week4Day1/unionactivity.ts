type PaymentMethod = "UPI"|"CreditCard"|"PayPal"
function methodtype(paymentype:PaymentMethod) {
      console.log(`payment method selected:`,  paymentype);
      
}
methodtype("UPI")
methodtype("CreditCard")
methodtype("PayPal")