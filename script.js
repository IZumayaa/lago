
const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");
const botonLimpiar = document.getElementById("limpiar");
const botonTexto = document.getElementById("textoFlores");
const botonMensaje = document.getElementById("mensajeEspecial");
const ondas = [];
const ondasLago = [];
const hojas = [];
const nieblas = [];
const peces = [];
const particulas = [];


function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// Estrellas
let estrellas = [];
for (let i = 0; i < 100; i++) {
  estrellas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2,
    alpha: Math.random(),
    dir: Math.random() * 0.5
  });
}

// Dibujar estrella
function dibujarEstrella(e) {
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
 ctx.fillStyle = "rgba(255,255,200," + e.alpha + ")";
  ctx.fill();
}

// Flores
let flores = [];
function crearFlor(x, y, escala, crearOnda = true)  {

flores.push({
    x,
    y,
    escala,
    offset: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 0.5
});

if (crearOnda) {
    ondas.push({
        x,
        y,
        radio: 30,
        alpha: 0.35
    });
}

}

for (let i = 0; i < 5; i++) {
  crearFlor(Math.random() * canvas.width,
   Math.random() * 
  canvas.height, 0.5
   + Math.random() * 1.2);
}

// Crear ondas por toda la pantalla
// Crear ondas por toda la pantalla
for (let i = 0; i < 40; i++) {

    ondasLago.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radio: 30 + Math.random() * 40,
        velocidad: 0.03 + Math.random() * 0.05,
        alpha: 0.04,
        rotacion: Math.random() * Math.PI
    });

}

for(let i=0;i<15;i++){

    nieblas.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        radio:80+Math.random()*120,
        velocidad:0.1+Math.random()*0.3
    });

}

for (let i = 0; i < 25; i++) {

    hojas.push({

        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,

        tamaño: 8 + Math.random() * 10,

        velocidad: 0.4 + Math.random() * 0.7,

        giro: Math.random() * Math.PI * 2,

        rotacion: Math.random() * 0.04 - 0.02,

        color: Math.random() > 0.5 ? "#f6d64a" : "#8cc96a"

    });

}

for(let i=0;i<6;i++){

    peces.push({

        x:Math.random()*canvas.width,
        y:canvas.height*0.4+
          Math.random()*canvas.height*0.5,

        velocidad:0.5+Math.random(),

        tamaño:10+Math.random()*8

    });

}

for (let i = 0; i < 180; i++) {

    particulas.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        radio: Math.random() * 2 + 0.5,

        alpha: Math.random(),

        velocidad: Math.random() * 0.015,

        brillo: Math.random() * Math.PI * 2

    });

}

function escribirConFlores(texto) {

 let tamaño = 120;

ctx.font = `bold ${tamaño}px Arial`;

while (ctx.measureText(texto).width > canvas.width - 80 && tamaño > 35) {

    tamaño -= 5;
ctx.font = `bold ${tamaño}px Arial`;

}

const ancho = ctx.measureText(texto).width;

const inicioX = (canvas.width - ancho) / 2;
const inicioY = canvas.height / 2;

    // Canvas temporal
    const temp = document.createElement("canvas");
    temp.width = canvas.width;
    temp.height = canvas.height;

    const tctx = temp.getContext("2d");

tctx.fillStyle = "white";
tctx.font = `bold ${tamaño}px Arial`;
    tctx.fillText(texto, inicioX, inicioY);

    const img = tctx.getImageData(0,0,temp.width,temp.height).data;

    flores.length = 0;

    for(let y=0;y<temp.height;y+=8){

        for(let x=0;x<temp.width;x+=8){

            const i=(y*temp.width+x)*4;

            if(img[i+3]>100){

crearFlor(
    x,
    y,
    0.25 + Math.random() * 0.15,
    false
);

            }

        }

    }

}

function dibujarOndasLago() {

    ondasLago.forEach((o) => {

        ctx.beginPath();

ctx.ellipse(

    o.x,
    o.y,
    o.radio,
    o.radio * 0.35,
    o.rotacion,
    0,
    Math.PI * 2
);

        ctx.strokeStyle = `rgba(255,255,255,${o.alpha})`;

        ctx.lineWidth = 1.5;

        ctx.stroke();

o.radio += o.velocidad;
if (o.radio > 120) {

    o.radio = 20;

    o.x = Math.random() * canvas.width;
    o.y = Math.random() * canvas.height;

}

o.x += Math.sin(Date.now() * 0.0003 + o.y) * 0.03;
o.y += Math.cos(Date.now() * 0.0002 + o.x) * 0.02;

    });

}

// AQUÍ PEGA ESTA FUNCIÓN

function dibujarOndas() {



    for (let i = ondas.length - 1; i >= 0; i--) {

        const o = ondas[i];

        ctx.beginPath();
        ctx.arc(o.x, o.y, o.radio, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${o.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        o.radio += 0.4;
        o.alpha -= 0.005;

        // Eliminar la onda cuando ya no se vea
        if (o.alpha <= 0) {
            ondas.splice(i, 1);
        }
    }




}

// Dibujar flor
function dibujarFlor(f) {
  const petalos = 6;
  const radio = 15 * f.escala;
  const yOffset = Math.sin(f.offset + Date.now()/1000 * f.speed) * 8; // movimiento vertical
  ctx.save();
  ctx.translate(f.x, f.y + yOffset);
  for (let i = 0; i < petalos; i++) {
    ctx.rotate((Math.PI * 2)/petalos);
    ctx.beginPath();
    ctx.ellipse(radio, 0, radio, radio/2, 0, 0, Math.PI*2);
    ctx.fillStyle = "#ffd1dc";
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0,0,8*f.escala,0,Math.PI*2);
  ctx.fillStyle = "#ff9eb5";
  ctx.fill();
  ctx.restore();
}

function dibujarHojas() {

    hojas.forEach(h => {

        h.y += h.velocidad;

        h.giro += h.rotacion;

        h.x += Math.sin(h.y * 0.03) * 0.5;

        ctx.save();

        ctx.translate(h.x, h.y);

        ctx.rotate(h.giro);

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            h.tamaño,
            h.tamaño / 2,
            0,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = h.color;

        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(-h.tamaño,0);

        ctx.lineTo(h.tamaño,0);

        ctx.strokeStyle="rgba(120,80,20,.6)";

        ctx.lineWidth=1;

        ctx.stroke();

        ctx.restore();

        // Cuando cae al agua

        if(h.y > canvas.height){

            ondas.push({

                x:h.x,

                y:canvas.height-5,

                radio:15,

                alpha:0.25

            });

            h.x=Math.random()*canvas.width;

            h.y=-20;

        }

    });

}

// Añadir flores con clic
canvas.addEventListener("click", (e) => {
  for (let i=0; i<3; i++) {
    crearFlor(e.clientX + (Math.random()-0.5)*50, e.clientY + (Math.random()-0.5)*50, 0.5 + Math.random());
  }
});

function dibujarAgua() {

    // Degradado del lago
    const grad = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );

    grad.addColorStop(0, "#8fd9ff");
    grad.addColorStop(0.30, "#5ebee6");
    grad.addColorStop(0.60, "#2d93c8");
    grad.addColorStop(1, "#0a5d87");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
// Ondas del lago

}

function dibujarPeces(){

    peces.forEach(p=>{

        p.x+=p.velocidad;

        if(p.x>canvas.width+50){

            p.x=-50;

        }

        ctx.save();

        ctx.translate(p.x,p.y);

        ctx.globalAlpha=0.25;

        ctx.fillStyle="#ffffff";

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            p.tamaño,
            p.tamaño/2,
            0,
            0,
            Math.PI*2
        );

        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(-p.tamaño,0);
        ctx.lineTo(-p.tamaño-8,-5);
        ctx.lineTo(-p.tamaño-8,5);

        ctx.fill();

        ctx.restore();

    });

}

function dibujarNiebla(){

    nieblas.forEach(n=>{

        n.x+=n.velocidad;

        if(n.x-n.radio>canvas.width){
            n.x=-n.radio;
        }

        const grad=ctx.createRadialGradient(
            n.x,n.y,0,
            n.x,n.y,n.radio
        );

        grad.addColorStop(0,"rgba(255,255,255,0.08)");
        grad.addColorStop(1,"rgba(255,255,255,0)");

        ctx.fillStyle=grad;

        ctx.beginPath();
        ctx.arc(n.x,n.y,n.radio,0,Math.PI*2);
        ctx.fill();

    });

}

function dibujarParticulas() {

    particulas.forEach(p => {

        // Brillo intermitente
        p.alpha = 0.3 + Math.sin(Date.now() * 0.002 + p.brillo) * 0.25;

        // Movimiento muy lento
        p.y -= p.velocidad;

        p.x += Math.sin(Date.now() * 0.001 + p.brillo) * 0.05;

        if (p.y < 0) {

            p.y = canvas.height;
            p.x = Math.random() * canvas.width;

        }

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radio,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;

        ctx.shadowColor = "white";
        ctx.shadowBlur = 8;

        ctx.fill();

        ctx.shadowBlur = 0;

    });

}

// Animación
function animar() {
dibujarAgua();
dibujarParticulas();
dibujarNiebla();
dibujarPeces();
  dibujarOndasLago();

  // Estrellas
  estrellas.forEach(e => {
    e.alpha += (Math.random()-0.5)*0.05;
    if (e.alpha<0) e.alpha=0;
    if (e.alpha>1) e.alpha=1;
    e.x += Math.sin(Date.now()/2000 + e.dir) * 0.2; // pequeño movimiento horizontal
    e.y += Math.cos(Date.now()/1500 + e.dir) * 0.1; // pequeño movimiento vertical
    dibujarEstrella(e);
  });


// Ondas
dibujarOndas();

dibujarHojas();

// Flores
flores.forEach(f => dibujarFlor(f));

requestAnimationFrame(animar);
}

animar();

botonLimpiar.addEventListener("click", () => {

    flores.length = 0;

    ondas.length = 0;

});

botonTexto.addEventListener("click", () => {

    const texto = prompt("¿Qué quieres escribir?");

    if(texto){

        escribirConFlores(texto.toUpperCase());

    }

});

botonMensaje.addEventListener("click", () => {

    escribirConFlores("Con mucho cariño");

});

