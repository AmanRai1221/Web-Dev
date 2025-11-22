use("CrudDb")

console.log(db);

db.createCollection("courses")

db.courses.insertOne({
    name: "Harrys web dev free course",
    price: 0,
    assignments: 12,
    projects: 45
})

db.courses.insertOne(
    [
        {
            name: "Harrys web dev free course",
            price: 0,
            assignments: 12,
            projects: 45
        },
        {
            name: "Fullstack JavaScript Bootcamp",
            price: 199,
            assignments: 20,
            projects: 15
        },
        {
            name: "React Mastery Program",
            price: 149,
            assignments: 10,
            projects: 12
        },
        {
            name: "Python for Beginners",
            price: 0,
            assignments: 8,
            projects: 5
        },
        {
            name: "Advanced Machine Learning",
            price: 299,
            assignments: 25,
            projects: 10
        },
        {
            name: "UI/UX Design Essentials",
            price: 99,
            assignments: 15,
            projects: 8
        },
        {
            name: "Data Science with Python",
            price: 249,
            assignments: 18,
            projects: 14
        },
        {
            name: "Mobile App Development with Flutter",
            price: 179,
            assignments: 12,
            projects: 10
        },
        {
            name: "Cyber Security Basics",
            price: 89,
            assignments: 10,
            projects: 6
        },
        {
            name: "Cloud Computing Fundamentals",
            price: 129,
            assignments: 14,
            projects: 9
        }
    ]

)

// Update
let a = db.courses.find({price:0})
console.log(a);

db.courses.updateOne({price:0}, {$set:{price:100}})

// db.courses.updateMany({price:0}, {$set:{price:100}})

// Delete
db.courses.deleteOne({price:0})
// db.courses.deleteMany({price:100})