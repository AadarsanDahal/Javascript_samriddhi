// promises :  used to handle asynchronous operations in JavaScript
// syntax :  new Promise((resolve, reject) => { ... });
// resolve :  called when the operation is successful
// reject :  called when the operation fails

// resolve and reject are functions passed to the Promise constructor

// creating promises 

let myPromis = new Promise ((resolve, reject) => {

    let condition = false; // change to false to see reject in action

    if (condition) {
        resolve("Promise is resolved successfully!");
    } else {
        reject("Promise is rejected!");
    }

});

// consuming promises using then and catch
myPromis.then(

    (result)=> {
        console.log(result);
        console.log(" inside then:") ;
    }
).catch(

    (error) => {
        console.log(error);
        console.error("inside error:");
    }
).finally(

    () => {
        console.log("Promise has been handled.");
    }
)

