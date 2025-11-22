// let a = prompt("Enter first number")
// let b = prompt("Enter second number")

// if(isNaN(a) || isNaN(b)){
//     // Throwing an Error
//     throw SyntaxError("Sorry this is not allowed")
// } 
// let sum = parseInt(a) + parseInt(b)

// console.log("Sum is ",sum)

// // Try catch Method
// try {
//     console.log("Sum is", sum*x)
// } catch (error) {
//     console.log("Error aa gaya bhai")
// }
class Animal{
    constructor(name){
        this.name = name
        console.log("Object is created..")
    }
    eats(){
        console.log("Kha raha hoon")
    }
    jumps(){
        console.log("Kood raha hoon")
    }
}

class Lion extends Animal{
    constructor(name){
        super(name)
        console.log("Object is created and he is a lion..")
    }
    eats(){
        super.eats()
        console.log("Kha raha hoon Roar")
    }
}

let a = new Animal("Bunny")
console.log(a)

let l = new Lion("Shera")
console.log(l)
