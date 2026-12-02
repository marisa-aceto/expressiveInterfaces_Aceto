let fadeB = document.getElementById("fadeBlack3");
let pic1 = document.getElementById("pic1");
let pic2 = document.getElementById("pic2");
let partySound = document.getElementById("partySound");
let studySound = document.getElementById("studySound");


function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
    }, 1000);
}

Faded();

pic1.addEventListener("mouseenter", function() {
    partySound.currentTime = 0;
    partySound.play();
});

pic1.addEventListener("mouseleave", function() {
    partySound.pause();
    partySound.currentTime = 0;
});

pic1.addEventListener("click", function() {
    localStorage.setItem("partying", "true");
    localStorage.setItem("studying", "false");
    window.location.href = "index8.html";
});

pic2.addEventListener("mouseenter", function() {
    studySound.currentTime = 0;
    studySound.play();
});

pic2.addEventListener("mouseleave", function() {
    studySound.pause();
    studySound.currentTime = 0;
});

pic2.addEventListener("click", function() {
    localStorage.setItem("studying", "true");
    localStorage.setItem("partying", "false");
    window.location.href = "index8.html";
});