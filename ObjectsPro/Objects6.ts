
interface pData 
{
    pname : string,
    page : number,
    pheight : number,
    pstate : string,
    pcentury : number,
    paddress : 
            {
                area : string,
                street : string,
                pin : number 
            }
}

let playerData : pData =
{
    pname : "Sachin",
    page : 40,
    pheight : 6,
    pstate : "MH",
    pcentury : 100,
    paddress : 
            {
                area : "Main Road",
                street : "Medical Colony",
                pin : 100090 
            }

}


//for in
for(let A in playerData)
{
    console.log(A +" Values ---->  " +playerData[A]);
}