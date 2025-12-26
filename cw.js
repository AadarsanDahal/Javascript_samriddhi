// Create a function that calculates the sum of numbers in an array using rest and spread operators.

let a = [1, 2, 3, 4, 5];

console.log("Array a:", a);

let sumUsingrest = (...Values) => {
    return Values.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

console.log("Sum of array a using Rest operator:", sumUsingrest(...a));


// Write a function to merge and destructure objects.
let obj1 ={
    name: "Bob",
    age: 25,
    city: "Los Angeles"
}

let obj2 ={
    profession: "Engineer",
    country: "USA",
    ...obj1
}

console.log("Merged Object:", obj2);

console.log("Destructured Values:");
let {name, age, city, profession, country} = obj2;
console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
console.log("Profession:", profession);
console.log("Country:", country);