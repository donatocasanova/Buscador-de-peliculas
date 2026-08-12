const form = document.getElementById("form");
const peli = document.getElementById("peli");
const div = document.getElementById("res");
form.addEventListener("submit" , buscarPeli);


function buscarPeli(e){
    e.preventDefault();
    fetch("https://api.tvmaze.com/search/shows?q=" + peli.value)
    .then(function(respuesta){
        return respuesta.json();
    })
    .then(function(datos){

        let nombre = document.createElement("H1");
        nombre.textContent = datos[0].show.name;

        let portada = document.createElement("img");
        portada.src = datos[0].show.image.medium;

        let genero = document.createElement("p")
        genero.textContent = datos[0].show.genres;
        
        let puntuacion = document.createElement("p")
        puntuacion.textContent = datos[0].show.rating.average;
        
        let estado = document.createElement("p")
        estado.textContent = datos[0].show.status;




        div.appendChild(nombre);
        div.appendChild(genero);
        div.appendChild(puntuacion);
        div.appendChild(estado);
        div.appendChild(portada);

    })

}

