

let a : number = 92;
let b : number = 61;
let c : number = 78;

if(a > c)   //1
{
    console.log("Cow says MOO MOO");   //if1
        if(b < a)  //2
            {
                console.log("Lion is the King of the Forest");  //if2
                    if(c < b)  //3
                        {
                             console.log("Snake Bites");   //if3
                        }
                console.log("Peacock is the National Bird")   //if2
            }
    console.log("Dog Barks");   //if1
}