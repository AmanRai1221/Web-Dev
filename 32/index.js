console.log("Hello i am Conditional Statment")

let age = 17;
let grace = 2;

age += grace
console.log(age)
console.log(age + grace)
console.log(age - grace)
console.log(age * grace)
console.log(age / grace)
console.log(age ** grace) //Squre root

if((age+grace)>18){
    console.log("You can Drive");
}
else{
    console.log("You cannot Drive");
}


a=6;
b=8;
let c = a>b ? (a-b):(b-a);
/*
translate to
if(a>b){
    let c = a-b;
}

else{
    let c = b-a;
}
*/