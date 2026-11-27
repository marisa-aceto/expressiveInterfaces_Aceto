let fadeB = document.getElementById("fadeBlack2");

function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";

    }, 2000);
}

Faded();