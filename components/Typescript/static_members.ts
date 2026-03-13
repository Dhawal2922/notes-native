// static keyword inside classes make them accessible without creating a new instance

class num{
    static getrandom(){
        return Math.random();
    }
}

let n1 = new num(); // Aise karne ki need nahi paregi agar static laga denge to