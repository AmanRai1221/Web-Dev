console.log("This tutorial on loops")

let a = 1;

// console.log(a)
// console.log(a+1)
// console.log(a+2)
// console.log(a+3)

for(let i=0; i<100; i++){
    console.log(a+i);
}

let obj={
    name: "Aman",
    role: "Programmer",
    company: "IndianCoder AI"
}
for(const key in obj){
    console.log(key)
}
for(const c of "Aman"){
    console.log(c)
}

let n = 0;
while(i<6){
    console.log(n)
    i++;
}

let i = 10;
do {
    console.log(i)
    i++;
} while (i<6);