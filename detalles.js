const params = new URLSearchParams(window.location.search);
const nombre = params.get('nombre');

const contenedor = document.getElementById('contenedor');

cargarInfo()

function cargarInfo(){
    fetch(`https://genshin.jmp.blue/characters/${nombre}?lang=es`)
    .then(response => response.json())
    .then(data => {
        contenedor.innerHTML = `
        <div class="gacha-card">
            <div class="gacha-image-container">
                <img class="gacha-splash"src="https://genshin.jmp.blue/characters/${nombre}/gacha-splash" alt="${data.name}">
            </div>
            <div class="gacha-info">
                <h1 class="gacha-nombre">${data.name}</h1>
                <div class="gacha-stats">
                    <div class="gacha-item"><strong>Vision: </strong>${data.vision}</div>
                    <div class="gacha-item"><strong>Arma: </strong>${data.weapon}</div>
                    <div class="gacha-item"><strong>Nación: </strong>${data.nation}</div>
                    <div class="gacha-item"><strong>Rareza: </strong>${data.rarity}</div>
                    <div class="gacha-item"><strong>Afiliación: </strong>${data.affiliation}</div>
                    <p class="gacha-description">${data.description}</p>
                </div>
                <button class="btn-regresar" onclick="window.history.back()">Regresar</button>
            </div>
        </div>
        `
    })
}