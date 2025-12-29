class car {
    constructor(colour, model, year) {
        this.colour = colour;
        this.model = model;
        this.year = year;
    }

    // methods
    run() {
        console.log(`${this.model} is running`);
    }
    stop() {
        console.log(`${this.model} is stopped`);
    }
}

// Creating objects
const car1 = new car("red", "BMW", 2020);
const car2 = new car("blue", "Audi", 2019);
const Tesla = new car("black", "Tesla", 2021);




console.log(Tesla);
console.log(car2);
console.log(car1);

console.log(Tesla.colour); // accessing property

Tesla.run();