function getUser() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve({ name: "Jhon", age: 26 })
        }, 
        
        2000)
    })
}


// async function
async function showUser() {

    console.log("Fetching user...")
    const user = await getUser()  
    console.log(user) 
}
showUser()


// using async awake for async fake api 

    let response = await fetch('https://jsonplaceholder.typicode.com/users/1');


console.log("Fetching user from fake api...");
let data = await response.json();
console.log(data);