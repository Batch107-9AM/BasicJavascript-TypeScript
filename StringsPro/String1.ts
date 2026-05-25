let J : string = "Hello Good Morning";

//number of characters
console.log("The Number of Characters in the given String : " +J.length);


//print character index format
console.log(J.charAt(0));

//print all characters   (pending)
console.log("-----------------------------------------------------------------------------")

for(let T = 0 ; T < J.length ; T++)
{
    console.log(J.charAt(T));
}

console.log("-----------------------Reverse Order-----------------------------------")

for(let T = J.length - 1 ; T >= 0  ; T--)
{
    console.log(J.charAt(T));
}






