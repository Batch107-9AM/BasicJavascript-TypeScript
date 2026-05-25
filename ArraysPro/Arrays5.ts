

let colors1 : string[]  = ["Green" , "Pink", "Indigo", "Purple", "Violet", "Orange", "White", "Red", "Yellow", "Blue"];
let colors2 : string[]  = ["Green" , "Pink", "Indigo", "Purple", "Violet", "Orange", "White", "Red", "Yellow", "Blue"];
let colors3 : string[]  = ["Green" , "Pink", "Indigo", "Purple", "Violet", "Orange", "White", "Red", "Yellow", "Blue"];


colors1.splice(3, 4);

console.log(colors1);

colors2.splice(5);

console.log(colors2);

colors3.splice(2, 2, "Gray", "Brown", "Gold", "Peach");

console.log(colors3);





