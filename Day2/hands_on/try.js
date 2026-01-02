let a = 4;
let b = 0;

try {

   
    let c = a / b;
     if (b === 0) {
        throw "Division by zero is not allowed";
    }
    console.log("Result:", c);
    

}
catch (error) {
    console.log("Error occurred during division:", error);
}

finally
{
    console.log("Execution of division operation is complete.");
}