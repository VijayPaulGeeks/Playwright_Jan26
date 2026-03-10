// learning call back function

function restaurant(callcustomer) {
    console.log("Restaurant: cooking food");

    setTimeout(() =>{
  
        console.log("Restaurant: food is ready");
        callcustomer();
    },3000);
}

     function customer() {
       console.log("Customer: Got the call, coming to eat");
}
    restaurant(customer);