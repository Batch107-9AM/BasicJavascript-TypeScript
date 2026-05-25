
let k : string = "";

for(let r : number = 1 ; r <= 4 ; r++)   //outer for ROWS
{ 

      
        for(let c : number = 1 ; c <=12 ; c++)  //inner for COLUMNS
        {
             k += r +" ";   //adding r value for 12 times          
        }

          k += "\n" ;   //moves to next line
      
}

  console.log(k);

