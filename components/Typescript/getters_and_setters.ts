// Not important

class User {
  constructor(
    public _name: string,
    public age: number,
  ) {}
  // getName() {
  //   return this.name;
  // }

  // setName(value : string){
  //   this.name = value;
  // }

  get name(){
    return this._name;
  }

  set name(value : string){
    this._name = value;
  }
}

let u1 = new User("Dhawal", 21);
