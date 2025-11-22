console.log("Aman Rai")

// let boxes = document.getElementsByClassName("box")
// console.log(boxes)

// boxes[2].style.backgroundColor = "red"

// document.getElementById("red").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "green"; //For First Box only

document.querySelectorAll(".box").forEach(e=>{
    e.style.backgroundColor = "green"; //For All Boxes
})