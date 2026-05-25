

function sriChaitanya(...stdcount : number[]) : void
{
    let stdsum : number = 0;

    for(let summing of stdcount)
    {
        stdsum += summing;   //adding individual summing of stdcount ---> stdsum
    }

    console.log("The Total Student count is  : " +stdsum);

}

sriChaitanya(34, 154, 78, 12, 91, 41, 65, 92, 55);