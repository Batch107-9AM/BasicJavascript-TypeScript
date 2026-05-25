

function mutliply1(m : number , n : number) : number
{
    let f : number = m*n;
    return f;
}

console.log(mutliply1(4, 7));

let multiply2 = (M : number , N : number) : number  => M*N;

console.log("The New Multiplication is : " +multiply2(13, 91));


let D = () : number  => new Date().getMinutes();

console.log(D());