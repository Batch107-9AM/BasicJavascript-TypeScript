let carData : string = "My Car Name is : Brezza , My Car Reg No : 9553, Engine No : 5678@&$46";

//remove alphabets
let removeAlpha : string = carData.replace(/[a-zA-Z]/g, ""); 
//remove alphabets CAPS only
let removeAlphaCaps : string = carData.replace(/[A-Z]/g, ""); 
//remove alphabets specialchars
let removeSpecial : string = carData.replace(/[^0-9a-zA-Z]/g, "");

console.log(removeAlpha);
console.log(removeAlphaCaps);
console.log(removeSpecial);



