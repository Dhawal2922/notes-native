// function abc(a:number , b:string){
//     // Here a can use all functions of number and b can use all dfucntions of a string
// }

// // Interface is just like the face of a object 
// // Example

// interface User{
//     name : string;
//     email : string;
//     password : string;
//     gender ?: string // ? ---> states that it is a optional field 
// }

// // Now User has three fields which it will take as parameter

// function abcd(obj : User){
//     // Now obj can use teh fields of User
// }

// // If we call the function we need to provide these 3 details 
// abcd({name : "harsh" , email: "haiufhdsauis@gmail.com" , password : "dbuahdbh"})









// Extending interfaces

// ---- one interface will extend another interface means it will have all the fields of the previous interface with some new value of its own

interface User {
    name : string;
    email : string;
    pass : string;
}

interface admin extends User{
    admin : boolean
}


// Type alliases ---- Creating your own data type

type value = number | string | null;
let a :value;



// Union and intersection 

let b : number | string ; // This is union where b can be both number and string

// Intersection

