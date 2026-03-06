


// let b = 20

// let c = "Hello"

// let d = null

// let e = True

// b = a

// a= 10

// console.log("a =" + a)
// console.log("b =" + b)

// let a = null

// console.log(typeof(a))

// let a = 10

// let b = 10

// console.log(a === b) 

// const numbers = [1, 2, 3, 4, 5]

// const numbers1 = [1, 2, 3, 4, 5]

// const numbers2 = numbers

// numbers.push(9)
// numbers2.push(19)

// console.log(numbers2)
// console.log(numbers)

const person = {
    name: "John",
    age: 30,
    city: "New York",
    subjects: ["Math", "Science", "History"]
}

const person1 = person

// Shallow copy

const person2 = {...person}


person2.name = "Jane"
person2.subjects.push("English")

console.log(person) 

console.log(person2)


const person3 = JSON.parse(JSON.stringify(person))

person3.name = "Alice"

console.log(person)
console.log(person3)

// Deep copy using structuredClone (available in modern browsers and Node.js 17+)

const person4 = structuredClone(person)
person4.name = "Bob"

console.log(person)
console.log(person4)

// Object.assign() creates a shallow copy

const person5 = Object.assign({}, person)
person5.name = "Charlie"
console.log(person)


// Static Side Generation
// Server Side Rendering
// Client Side Rendering