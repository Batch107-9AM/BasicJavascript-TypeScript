
interface wife 
{
    wname : string,
    wage : number,
    wplace : string
}

interface husband 
{
    hname : string,
    hage : number,
    hplace : string
}


let wifeData : wife=
{
    wname : "Juliet",
    wage : 26,
    wplace : "Hyderbad"
}

let husbandData : husband =
{
    hname : "Romeo",
    hage : 31,
    hplace : "Secunderabad"
}

let wifeandhusband = {...wifeData, ...husbandData};

console.log(wifeandhusband);