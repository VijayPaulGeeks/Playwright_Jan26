//Characteristics /Behaviour of var, let, const at the time of redeclaration and reassignment


//var redeclaration is allowed

 //var x = 100
 //var x = 100
 //console.log(x); //undefined 

//var reassignment is allowed 

// var x = 100
// var x = 101 
// console.log(x); //101
// console.log(typeof x);

//let redeclaration is not allowed

 //let y
 //let y 
//console.log(y); //undefined 

//let reassignment is allowed

 // let y = 100
  //y = 100 
 //console.log(y); //101
 //console.log(typeof y);

//const redeclaration is not allowed also initilization is mandatory

//const z
//const z

//console.log(z);  

//const reassignment is not allowed 

//const z = 100
  //    z = 101 
//console.log(z); //101