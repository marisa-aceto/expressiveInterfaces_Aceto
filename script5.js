let fadeB = document.getElementById("fadeBlack3");
let complete = document.getElementById("complete");
let shopping = document.getElementById("shopping");
let laptop = document.getElementById("laptop");
let checkout = document.getElementById("checkout");
let desk = document.getElementById("desk");


function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
        shopping.style.opacity = "1";
        laptop.style.opacity = "1";
        checkout.style.opacity = "1";
        desk.style.opacity = "1";
    }, 1000);

    complete.style.backgroundColor = "rgb(64, 134, 64)";

}

Faded();

function Completing() {
    complete.style.opacity = "1";

    setTimeout(function() {
        window.location.href = "index7.html";
    }, 3000);
}