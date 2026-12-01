let fadeB = document.getElementById("fadeBlack3");
let complete = document.getElementById("complete");

function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
    }, 1000);

    complete.style.backgroundColor = "rgb(207, 5, 5)";

}

Faded();

function Completing() {
    complete.style.opacity = "1";
}