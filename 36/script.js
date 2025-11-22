let button = document.getElementById("btn")

// List of all mouse events 
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events
// button.addEventListener("click", ()=>{
button.addEventListener("dblclick", ()=>{
    // alert("I was clicked. Yayyy!")
    document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b>"
})