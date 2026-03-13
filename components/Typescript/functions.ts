// function types

function abcd(name: string, cb: (value: string) => void) {
  // cb is callback

  cb("hey"); // --- Since cb is has a value inside it and it is a string
}

abcd("harsh", (value: string) => {
  console.log(value);
});



// Rest parameters

// ... --- this is known as the rest operator

function abcdef(...args : number[]){

}

abcdef(1,2,325,354,7,34,2,4,2)