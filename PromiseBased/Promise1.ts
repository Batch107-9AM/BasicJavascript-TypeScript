
//asynchronous functions with respect promise --> approve or reject


function ageCheck() : Promise<string>
{
    return new Promise((resolve, reject) =>
    {
        let age : number = 19;
        if(age <= 18)
        {
            resolve("He/She is a TeenAge")
        }
        else
        {
            reject (new Error ("He/She is an Adult"));
        }
    })
}

async function ageValidate() : Promise<void>
{
    const res : string = await ageCheck();
    console.log(res);
}

ageValidate();