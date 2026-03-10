import { employeeDetails } from "./Access_modifier_parent";

class company extends employeeDetails{

  empprotected(){  //get the protected data 

    console.log(this.ePhNumber);
    
    
  }

}

 const fetchdata = new company
 fetchdata.printempdetails()
 fetchdata.empprotected()
 console.log(fetchdata.readdata);
 fetchdata.renamepassword = "newPassword"
 console.log(fetchdata.readdata)
 
 