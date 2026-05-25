
let k : string = "";

for(let r : number = 1 ; r <= 3 ; r++)   //outer for ROWS
{ 

      
        for(let c : number = 1 ; c <=9 ; c++)  //inner for COLUMNS
        {
             k += c +" ";   //adding 1 to 9            
        }

        k += "\n" ;   //moves to next line
}

 console.log(k);