console.log("Spread and Rest Operator Examples");

// ... -> Spread OR Rest Operator

// Array spreading

//Spread operator

let myArray = ["mango","apple","coconut"];
let myArray2 = ["banana","grapes","orange"];

console.log("Original Array 1:", myArray);
console.log("Spraded Array:", ...myArray);

let combinedArray = [...myArray, ...myArray2, "kiwi"];
console.log("Combined Array:", combinedArray);

let obj1={
marks : 85,
subject : "Maths",
passMarks : 35,

}

let obj2={
studentName : "Alice",
contact: 999888222,
address : "123 Main St",
obj1
}

console.log("Combined Object:", obj2);

let sum = (a,b,c,d,e,f,g,h,i,j,k,l) => {

    return a+b+c+d+e+f+g+h+i+j+k+l;
}


console.log("Sum of numbers:", sum(1,2,3,4,5,6,7,8,9,10,11,12));

// using rest operator
let sumUsingrest = (...Values) => {
    return Values.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

let result = sumUsingrest(1,2,3,4,5,6,7,8,9,10,11,12);
console.log("Sum using Rest operator:", result);

