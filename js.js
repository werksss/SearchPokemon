let url = 'https://pokeapi.co/api/v2/pokemon/'

let resultElement = document.getElementById("result");
let searchElemetn = document.getElementById("search");
let submit = document.getElementById("submit");

submit.addEventListener('click', (event)=> {
    search(searchElemetn.value)
})

document.body.addEventListener('keydown', (event)=> {
    if(event.key === 'Enter'){
        search(searchElemetn.value)
    }
})

function search(pokemonName){
    fetch(url+pokemonName.toLowerCase())
    .then(async (response)=> {
        let data = await response.json()
        console.log(data)
        drawPokemon(data)
    })
}

function drawPokemon(pokemon){
    resultElement.innerHTML = ""
    let pokemonElement = document.createElement("div")
    pokemonElement.classList.add("pokemon")
    pokemonElement.innerHTML = `
        <p>id: ${pokemon.id}</p>
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}">
    `

    let typeList = document.createElement('ul')
    populateList(pokemon.types, typeList)
    pokemonElement.appendChild(typeList)
    resultElement.appendChild(pokemonElement)
}

function populateList(types, ul){
    types.forEach((type)=> {
        let typeItem = document.createElement('li')
        typeItem.innerText = type.type.name
        ul.appendChild(typeItem)
    })
}




