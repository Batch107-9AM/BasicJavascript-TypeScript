
let m : string = "Hello";

switch(m)
{

default : console.log("Entered Month code is INCORRECT");
            break;
case "Nov" : console.log("Month is November");
            // break;
case "Jan" : console.log("Month is January");
           //  break;
case "Apr" : console.log("Month is April");
           //  break;
case "Sep" : console.log("Month is September");
           //  break;
case "Jun" : console.log("Month is June");
           //  break;
case "My" : console.log("Month is May");
            // break;   --> fall through condition
case "Oct" : console.log("Month is October");
             //break;
case "Jul" : console.log("Month is July");
            // break;
case "Feb" : console.log("Month is Febuary");
             break;
case "Aug" : console.log("Month is August");
             break;
case "Dec" : console.log("Month is December");
             break;
case "Mar" : console.log("Month is March");
             break;

}