// typing animation

const words = ["Java Full Stack Developer","Java Developer","Web Developer"];

let wordIndex = 0;
let charIndex = 0;

function type(){

const currentWord = words[wordIndex];

document.getElementById("typing").textContent =
currentWord.substring(0,charIndex);

charIndex++;

if(charIndex > currentWord.length){

charIndex = 0;
wordIndex++;

if(wordIndex >= words.length){
wordIndex = 0;
}

}

setTimeout(type,120);

}

type();


// smooth scroll

document.querySelectorAll(".nav-link").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
});

});

});