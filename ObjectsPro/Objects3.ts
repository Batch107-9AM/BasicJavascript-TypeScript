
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


//adding an element in the object
playerData.calledAs  = "God of Cricket";

console.log(playerData.calledAs);

//overriding an element in the object
playerData.pstate = "Maharastra";
console.log(playerData.pstate);

//delete an element
delete playerData.paddress.pin;
console.log(playerData);


