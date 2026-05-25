

function bankData(empname : string, aadhar? : number, custid? : number) : void
{
    if(aadhar == undefined && custid == undefined)
    {
        console.log("The Customer name is :" +empname + " , Customer is not willing to provide aadhar and custid to public");
    }
    else
    {
        console.log("The Customer name is :" +empname + " , Customer aadhar is : " +aadhar +" and custid is " +custid);
    }

}

bankData("Jhansi", 789056, 3439468234);