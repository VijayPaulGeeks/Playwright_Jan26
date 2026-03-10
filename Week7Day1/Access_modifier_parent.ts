
export class employeeDetails{

    //setting up the parameters
   public eId: number
   public  eName: string
   protected ePhNumber: number
   private ePassword: string

   //constructor
   constructor(){
    this.eId = 15321
    this.eName = "Vijay"
    this.ePhNumber = 9789645432
    this.ePassword="Welcome@123"

}
   printempdetails(){
    console.log(`Emplpyee details are: ${this.eId} ${this.eName} ${this.ePassword} ${this.ePhNumber}`);
    
   }

  public get readdata(){

    return this.ePassword


   }
   public set renamepassword(newPass:string){
       this.ePassword=newPass

   }

}