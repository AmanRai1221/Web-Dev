// async function getData() {
//     // Simulate getting data from server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("455")
//         }, 3500);
//     })
// }

// Settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully
async function getData() {
    // Simulate getting data from server
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await x.json()
    console.log(data)
    //   .then(response => response.json())
    //   .then(json => console.log(json))
}
async function main() {
    console.log("Loading modules")

    console.log("Do somthing else")

    console.log("Load data")
    let data = await getData()
    console.log(data)

    console.log("process data")
    console.log("task 2")
}
main()
