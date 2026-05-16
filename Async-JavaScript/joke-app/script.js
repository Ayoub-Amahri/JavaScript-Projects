async function getJoke(){

    let joke = document.getElementById("joke");

    joke.innerHTML = "Loading... ⏳";

    try{

        let response = await fetch("https://official-joke-api.appspot.com/random_joke");

        let data = await response.json();

        joke.innerHTML = `
            ${data.setup} <br><br>
            😂 ${data.punchline}
        `;

    }catch(error){

        joke.innerHTML = "Error loading joke ❌";
    }
}