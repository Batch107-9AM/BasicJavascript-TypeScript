
let x : number = 13;
let y : number = 74;

try
{
    let A = new Array(12.7);
}
catch(good)
{
    console.log("Given array length is INVALID");     //user handled the exception
}

finally
{
    console.log("Irrespectie of TRY or CATCH Finaaly will run");
}

console.log("The Sum of X and Y is : " +(x+y));

