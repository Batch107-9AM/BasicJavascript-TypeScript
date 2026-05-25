


let fancynum : number[] = [40, 52, 61, 1, 76, 23, 31, -17, 19];

//map

let addnewnum : number [] = fancynum.map( k => k+5);

console.log(addnewnum);

//filer
let filerfour = fancynum.filter( s => s%4 != 0);

console.log(filerfour);
