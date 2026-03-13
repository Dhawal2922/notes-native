// class Device {
//     name = "lg";
//     price = 12000;
//     category = "digital"
// }

// let d1 = new Device();
// let d2 = new Device();

// The main problem here is all the new devcies will have the same content as we have defined so to get rid of this we use constructors


class humanMaker{
    constructor(public name:string , public gender : string){

    }
}

new humanMaker("harsh" , "male")
 // Constructor me app jo bhi likhte ho wo yaha pass karna hoga warna error
   
class music {
    constructor (public name: string , public artist: string , public thumbnail : string = "thumbnail.jpg"){
        
    }
}

let m1 =  new music("Web dev" , "Shreyians coding school" )





//// This keyword

class abcd{

    name = "Dhawal";

    // A function in class is called a method 

    changeName(){
        this.name // now to get the name we need to write this.name 
    }
}


