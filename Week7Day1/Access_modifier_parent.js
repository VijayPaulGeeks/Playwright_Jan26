"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeDetails = void 0;
var employeeDetails = /** @class */ (function () {
    //constructor
    function employeeDetails() {
        this.eId = 15321;
        this.eName = "Vijay";
        this.ePhNumber = 9789645432;
        this.ePassword = "Welcome@123";
    }
    employeeDetails.prototype.printempdetails = function () {
        console.log("Emplpyee details are: ".concat(this.eId, " ").concat(this.eName, " ").concat(this.ePassword, " ").concat(this.ePhNumber));
    };
    Object.defineProperty(employeeDetails.prototype, "readdata", {
        get: function () {
            return this.ePassword;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(employeeDetails.prototype, "renamepassword", {
        set: function (newPass) {
            this.ePassword = newPass;
        },
        enumerable: false,
        configurable: true
    });
    return employeeDetails;
}());
exports.employeeDetails = employeeDetails;
