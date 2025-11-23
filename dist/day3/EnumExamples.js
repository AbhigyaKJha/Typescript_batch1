var Weekdays;
(function (Weekdays) {
    Weekdays[Weekdays["Monday"] = 10] = "Monday";
    Weekdays[Weekdays["Tuesday"] = 11] = "Tuesday";
    Weekdays[Weekdays["Wednesday"] = 12] = "Wednesday";
    Weekdays[Weekdays["Thursday"] = 13] = "Thursday";
    Weekdays[Weekdays["Friday"] = 14] = "Friday";
    Weekdays[Weekdays["Saturday"] = 15] = "Saturday";
    Weekdays[Weekdays["Sunday"] = 16] = "Sunday";
})(Weekdays || (Weekdays = {}));
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["Success"] = 200] = "Success";
    HttpStatus[HttpStatus["NotFound"] = 404] = "NotFound";
    HttpStatus[HttpStatus["InternalServerError"] = 500] = "InternalServerError";
})(HttpStatus || (HttpStatus = {}));
console.log(HttpStatus.Success);
