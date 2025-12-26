console.log("Destructuring Assignment Examples");

let number = [ 10,12,14,16];

let [a, b, c, d] = number;
console.log("Values:", a, b, c, d);
console.log("Array A:", number);


//JSON Object Destructuring
let myObject = {

    fullName : "John Doe",
    age: 30,
    city: "New York",
    "gender":"male "
}


let {gender,age, fullName, city} = myObject;

console.log("Object Values:", fullName);
console.log(`Age: ${age}`);
console.log(`City: ${city}`);

