

function jobData(empname : string, age : number , status : string = "Retire") : void
{
    if(age <= 60)
    {
        console.log("The Person has to Serve for More years");
    }  
    else
    {
        console.log("The Person should eligible for : " +status);
    } 
}

jobData("Rani", 31);