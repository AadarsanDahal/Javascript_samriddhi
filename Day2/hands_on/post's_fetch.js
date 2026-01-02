let post = async () => {
try {

    console.log("Fetching post data...");
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let realData = await response.json();

    console.log("Post data:", realData);

    


}
catch (error) {

    console.log("Error occurred while fetching post data:", error);

    if (error == "TypeError: fetch failed") {
        console.log("Network error, please check your internet connection.");}
}



}

post();