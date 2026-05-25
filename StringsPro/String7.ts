let m : string = "Mother ";
let f : string = "Father ";


let mrole : string = m.concat("is the Queen of the House");
console.log(mrole);

let familyrole : string = mrole.concat(" and King in the House is ").concat(f);

console.log(familyrole);

console.log(familyrole.includes("King"))  //true
console.log(familyrole.includes("king"))  //false

console.log(familyrole.startsWith("Mo")); //true
console.log(familyrole.endsWith("er "));  //true















