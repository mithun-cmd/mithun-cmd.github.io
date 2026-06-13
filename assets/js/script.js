const roles = [
    "Cybersecurity Enthusiast",
    "Penetration Tester",
    "Bug Hunter",
    "Python Developer"
];

let roleIndex = 0;
let charIndex = 0;

function typeRole() {
    const typingElement = document.getElementById("typing");

    if (charIndex < roles[roleIndex].length) {
        typingElement.innerHTML += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeRole, 80);
    } else {
        setTimeout(eraseRole, 2000);
    }
}

function eraseRole() {
    const typingElement = document.getElementById("typing");

    if (typingElement.innerHTML.length > 0) {
        typingElement.innerHTML =
            typingElement.innerHTML.slice(0, -1);
        setTimeout(eraseRole, 40);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
        setTimeout(typeRole, 500);
    }
}

window.onload = typeRole;

// MATRIX EFFECT

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars =
"01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){
    drops[i] = 1;
}

function drawMatrix(){

    ctx.fillStyle = "rgba(10,15,28,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for(let i=0;i<drops.length;i++){

        const text =
            chars[Math.floor(Math.random()*chars.length)];

        ctx.fillText(
            text,
            i*fontSize,
            drops[i]*fontSize
        );

        if(
            drops[i]*fontSize > canvas.height &&
            Math.random() > 0.975
        ){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix,35);

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

// Scroll Animation

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}else{

entry.target.classList.remove("show");

}

});

},

{
threshold:0.15
}

);

document
.querySelectorAll(".hidden")
.forEach((el)=>observer.observe(el));