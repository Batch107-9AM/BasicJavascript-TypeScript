
function add() : number  //number is returntype with number value and without any parameters
{
    let x : number = 17;
    let y : number = 15;
    console.log("The Sum of X and Y is : " +(x+y));
   return y;
}

console.log(add());  //first we are calling the function and second it returns and prints the value



function student() : string  //string is returntype with string value and without any parameters
{
    let stdmarks : number = 71;
    let stdage : number = 19;
    let stdname : string = "Raju";
    console.log("The Sum of Stdmarks and Stdage : " +(stdmarks+stdage))
    return stdname;
}

console.log(student());


function employee() : string  
{
    let empsal : number = 10000;
    let empage : number = 21;
    let empname : string = "Jyothi";
    console.log("We are Checking Employee Data");
    return empname+empage;
    //return empage;  //Unreachable code detected
}

console.log("EmpData " +employee());

