
  function criarArquivo(dados){
    const filmesJSON = JSON.stringify(dados)
    const fs = require('fs');
    fs.writeFileSync("filmes.json", filmesJSON);
}


//criarArquivo(filmes)


let arquivo
function lerArquivo(){
    arquivo = require("./filmes.json")
}
lerArquivo()


function mostrarfilmes(lista,tipo){
    console.log("##### FILMES "+tipo +" #####")
    lista.forEach((filmes) => {
        console.log(filmes.titulo + " - " + 
                    filmes.autor + " Ano:" + 
                    filmes.ano + " duracao:" +
                    filmes.duracao + " imdb: "+
                    filmes.imdb)
    })
}
mostrarfilmes(arquivo,"ESTOQUE")


function Filtrados(nota) {
    let filmesFiltrados = arquivo.filter((filmes) => filmes.imdb >= nota)
    mostrarfilmes(filmesFiltrados,"FILTRADOS")
}
Filtrados(8)

function Maior(){
let tituloMaior = arquivo.map((filmes) => {
    return {...filmes, titulo: filmes.titulo.toUpperCase()}
})
mostrarfilmes(tituloMaior, "MAIUSCULO")
}
Maior()
