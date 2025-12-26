// this keyboard example
// this keyboard in key:value pair

let laptop= {
    LaptopName: "Dell",
    price:50000,
    specification: " Core i9 ,8GB RAM, 512GB SSD",
    color: "Silver, black",
    displayPrice: function(){
        console.log("The price of the laptop is :",this.price)
    },

    displaycolour: ()=>{
        console.log("The color of the laptop is :",this.color)
    },

    displaySpecification : function(){
        console.log("The specification of the laptop is :",this.specification)
    }
}
console.log(laptop);
laptop.displayPrice();


let tempfunc = laptop.displaycolour;
tempfunc(); // undefined because this keyword is lost in arrow function


// Solution to re preserve this function 
let tempFunction = laptop.displaySpecification.bind(laptop);
console.log("Using bind method to preserve this keyword:");
tempFunction();