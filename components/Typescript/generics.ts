// We want to create a function that can recieve any data type and print the value as output

function abcd<T>(a: T) {
  //-- Writing like this make the argument of any type , just during the call we need to mention the datatype
}

abcd<string>("harsh");


// Generic in interface
interface user<T>{
    name : string ;
    age : number;
    key : T
}

function login(obj:user<string>){}

login({name : "dhawal" , age : 21 , key : "jksfh"})