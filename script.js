const background = document.querySelector('.mapa');//seleciona a classe mapa
const backgrounds = ["./maps/map 01.gif","./maps/map 02.gif","./maps/map 03.gif"]; //array com os caminhos dos mapas

const random = Math.floor(Math.random() * backgrounds.length); //gera um numero aleatorio baseado no tamanho do array
//atribui a imagem de fundo um dos caminhos do array baseado no numero aleatorio gerado
background.src = backgrounds[random] //atribui a imagem de fundo um dos caminhos do array baseado no numero aleatorio gerado

const hero = document.querySelector('.hero'); //seleciona a classe hero

const positions = {
    left: 0
};

function Move(top, left) { //função que move o personagem
    hero.style.top = top + 'px';
    hero.style.left = left + 'px';
}

document.addEventListener('keydown', (event) => { //adiciona um evento de escuta para quando uma tecla for pressionada
    if (event.key === 'ArrowLeft') {
        positions.left -= 10;
    }
    else if (event.key === 'ArrowRight') {  
        positions.left += 10;
    }
    Move(positions.top, positions.left);
});





