const muro = document.getElementById('contenedor');
const busqueda = document.getElementById('busqueda')

obtenerInformacionGlobal()

function obtenerInformacionGlobal(){
    fetch(`https://genshin.jmp.blue/characters/all?lang=es`)
        .then((response) => response.json())
        .then((data)=>{
            muro.innerHTML = ""
            data.forEach(personaje => {
                muro.innerHTML += `
                <div class="personaje-card" onclick="mostrarInfo('${personaje.name}')">
                <img class="imagenPerfil" id="imagenPerfil" src="${obtenerImagen(personaje.name)}" alt="Foto de personaje">
                <h1 id="nombre">${personaje.name}</h1>
                <div class="stats-container">
                    <div class="stat-item"><strong>Vision: </strong>${personaje.vision}</div>
                    <div class="stat-item"><strong>Arma: </strong>${personaje.weapon}</div>
                    <div class="stat-item"><strong>Nación</strong>${personaje.nation}</div>
                </div>
                </div>
            `;
            });
        })
};

function obtenerImagen(personaje) {
    const nombreCorto = normalizarNombre(personaje)
    return `https://genshin.jmp.blue/characters/${nombreCorto}/icon`;
};

function normalizarNombre(nombre){
    if(nombre === 'Hu Tao') return 'hu-tao';
    let nombreOriginal = nombre; 
    const sinAcentos = nombreOriginal.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const slug = sinAcentos.toLowerCase().replace(/\s+/g, '-');
    const partes = slug.split('-');
    const nombreCorto = partes.pop();
    return nombreCorto;
};

const mostrarInfo = (nombre) => {
    nombre = normalizarNombre(nombre);
    window.location.href = `mostrarInfo.html?nombre=${nombre}`;
};


function buscarPersonaje(){
    if(busqueda.value){
        fetch(`https://genshin.jmp.blue/characters/${busqueda.value}?lang=en`)
        .then(response => response.json())
        .then(data => {
            muro.innerHTML = "";
            console.log(data)
            cargarTarjeta(data)
        })
    } else obtenerInformacionGlobal();
}

function cargarTarjeta(personaje){
    muro.innerHTML += `
                <div class="personaje-card" onclick="mostrarInfo('${personaje.name}')">
                <img class="imagenPerfil" id="imagenPerfil" src="${obtenerImagen(personaje.name)}" alt="Foto de personaje">
                <h1 id="nombre">${personaje.name}</h1>
                <div class="stats-container">
                    <div class="stat-item"><strong>Vision: </strong>${personaje.vision}</div>
                    <div class="stat-item"><strong>Arma: </strong>${personaje.weapon}</div>
                    <div class="stat-item"><strong>Nación</strong>${personaje.nation}</div>
                </div>
                </div>`
}