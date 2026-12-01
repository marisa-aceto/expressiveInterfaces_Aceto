let fadeB = document.getElementById("fadeBlack3");
let complete = document.getElementById("complete");

function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
    }, 1000);

    complete.style.backgroundColor = "rgb(64, 134, 64)";

}

Faded();

function Completing() {
    complete.style.opacity = "1";
}