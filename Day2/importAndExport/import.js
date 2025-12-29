import calc , {pi, calculateAreaOfCircle,calculatePerimeterOfCircle} from './export.js';    
console.log("Value of PI:",pi);
let radius = 5;
let area = calculateAreaOfCircle(radius);
let perimeter = calc(radius);
console.log(`Area of circle with radius ${radius} is:`,area);
console.log(`Perimeter of circle with radius ${radius} is:`,perimeter);