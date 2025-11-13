const nombre = prompt("Ingrese su nombre:"); 
const apellido = prompt("Ingrese su apellido:");

alert(`Bienvenido ${nombre} ${apellido} A crear tu libro desde cero.`)

const botones = document.querySelectorAll('.btn-class');
const resultado = document.getElementById('resultado');

botones.forEach((boton) => {
    boton.addEventListener('click', () => {
        const input = boton.previousElementSibling;
        const etiqueta = boton.parentElement.querySelector('label').textContent;

        
        console.log(` ${etiqueta}: ${input.value}`);

      
        const p = document.createElement('p');
        p.textContent = `${etiqueta}: ${input.value}`;
        resultado.appendChild(p);
    });
});

const btnFinal = document.getElementById('btn');

btnFinal.addEventListener('click', (e) => {
    e.preventDefault();

    const ano = document.getElementById('ano').value;
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;
    const capitulos = document.getElementById('capitulos').value;

    console.log(" Tu libro completo:");
    console.log("----------------------");
    console.log(" Año:", ano);
    console.log(" Título:", titulo);
    console.log(" Autor:", autor);
    console.log(" Capítulos:", capitulos);
    console.log("----------------------");
    console.log(" Libro enviado correctamente.");


    resultado.innerHTML = `
        <div class="libro-final">
            <h2> Resultado de tu libro</h2>
            <p><strong>Año:</strong> ${ano}</p>
            <p><strong>Título:</strong> ${titulo}</p>
            <p><strong>Autor:</strong> ${autor}</p>
            <p><strong>Capítulos:</strong> ${capitulos}</p>
            <p class="exito"> Libro enviado correctamente.</p>
        </div>
    `;
});
