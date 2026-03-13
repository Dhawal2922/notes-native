// class Device {
//     name = "lg";
//     price = 12000;
//     category = "digital"
// }
// let d1 = new Device();
// let d2 = new Device();
// The main problem here is all the new devcies will have the same content as we have defined so to get rid of this we use constructors
var humanMaker = /** @class */ (function () {
    function humanMaker(name, gender) {
        this.name = name;
        this.gender = gender;
    }
    return humanMaker;
}());
new humanMaker("harsh", "male");
// Constructor me app jo bhi likhte ho wo yaha pass karna hoga warna error
var music = /** @class */ (function () {
    function music(name, artist, thumbnail) {
        if (thumbnail === void 0) { thumbnail = "thumbnail.jpg"; }
        this.name = name;
        this.artist = artist;
        this.thumbnail = thumbnail;
    }
    return music;
}());
var m1 = new music("Web dev", "Shreyians coding school");
//// This keyword
var abcd = /** @class */ (function () {
    function abcd() {
        this.name = "Dhawal";
    }
    // A function in class is called a method 
    abcd.prototype.changeName = function () {
        this.name; // now to get the name we need to write this.name 
    };
    return abcd;
}());
