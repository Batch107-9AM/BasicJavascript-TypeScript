
let k : string = "";

for(let r : number = 1 ; r <= 8 ; r++)   //outer for ROWS
{ 

      
        for(let c : number = 1 ; c <=r ; c++)  //inner for COLUMNS
        {
             k += c;     
        }

          k += "\n" ;   //moves to next line
      
}

  console.log(k);

