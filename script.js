function main() {
const input = document.getElementById('input');
const input2 = document.getElementById('input2');
const boton = document.getElementById('boton');
const tareas = document.getElementById('tareas');

boton.addEventListener('click', () => {
    const texto = input.value;
    const texto2 = input2.value;
    if (texto === '' || texto2 === '') {
        alert('Por favor, ingresa una tarea y una fecha.');
        return;
    }
    else {
tareas.innerHTML += `<div class='h3 text-primary p-2'>Realizar para: ${texto2}<br>${texto}<br><br><button class='btn2 btn-danger'>Eliminar</button><button class='btn3 btn-strange'>realizada</button></div>`;
    }
});

document.addEventListener('click',(e)=>{
 if(e.target.parentElement.className == 'h3 text-primary p-2'){
  e.target.parentElement.remove();
 }
});
}

function realizada() {
    const input = document.getElementById('input');
    const tareas = document.getElementById('tareas');

    tareas.addEventListener('click', (e) => {
        const texto = input.value;
        if (e.target.classList.contains('btn3')) {
            e.target.parentElement.innerHTML = "<span class='text-success'>La tarea (" + texto + "), fue realizada <br><br><button class='btn2 btn-danger'>Eliminar</button></span>";
        }
        else if (e.target.classList.contains('btn2')) {
            e.target.parentElement.remove();
        }
    });

}


window.addEventListener('load', main);
window.addEventListener('load', realizada);