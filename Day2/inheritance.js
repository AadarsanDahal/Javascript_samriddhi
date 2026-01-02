class Vehicle {
    constructor(name, colour, sound , speed) {
        this.name = name;
        this.colour = colour;
        this.sound = sound;
        this.speed = speed;
    }

    // method makeing

    move() {
        console.log(`${this.name} is moving at speed of ${this.speed} km/h`);   
    }

    horn() {
        console.log(`${this.name} goes peep peep ${this.sound}`);
    }
}


class Bike extends Vehicle

{
    constructor(name, colour, sound, speed, type) {
   
        super(name, colour, sound, speed);
             this.type = type;
    }


}

let bike1 = new Bike("Ducati", "Red", "Vroom", 150, "Sports Bike");

let bike2 = new Bike("Harley Davidson", "Black", "Braaap", 120, "Cruiser Bike");

console.log(bike1);
bike1.move();

console.log(bike2);
bike2.horn();