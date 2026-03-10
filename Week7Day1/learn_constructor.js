var PlaywrightMethod = /** @class */ (function () {
    //default constructor
    // constructor(){
    // console.log("Default")
    // }
    //parameter constructor
    function PlaywrightMethod(browsername) {
        //property
        this.browserName = 'Chrome';
        //this.browserName=edge
        this.browserName = browsername;
        console.log(this.browserName);
        //this it going refer your current class property and methods
    }
    //method
    PlaywrightMethod.prototype.laodUrl = function () {
        console.log("Load Url");
        console.log("HI");
    };
    return PlaywrightMethod;
}());
//syntax for create a object
var obj = new PlaywrightMethod('Edge');
//objectName.methodName
//objectName.propertyName
obj.laodUrl();
console.log(obj.browserName);
