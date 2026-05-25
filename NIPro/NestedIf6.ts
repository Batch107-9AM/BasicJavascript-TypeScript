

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
                    else   //if3
                        {
                            console.log("Fish Swims")
                        }
                console.log("Peacock is the National Bird")   //if2
            }

            else  //if2
            {
                console.log("Train Runs")
            }
    console.log("Dog Barks");   //if1
}
else  //if1
{
    console.log("Human Eats Biryani");
}