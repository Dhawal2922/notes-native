 // Private ,  Public  , Protected

// class BottleMaker{
//     constructor(public name : string){} // Publicly accessible

// }

// let b1 = new BottleMaker("Milton");





// class MetalBottleMaker extends BottleMaker{
//     constructor (name : string){
//         super(name);
//     }

     
// }



// public kahi bhi use ho sakta h , private khali uss class me use h sakta h  , aur proteted uss class me aur aur uss class ko jo jo extend kar raha h unn sabme 

class User{
    constructor (public readonly name : string){} // readonly is used if we dont want that its value should be changed 
}