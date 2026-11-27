let fadeB = document.getElementById("fadeBlack3");
let phone = document.getElementById("phone3");


function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";

    }, 1000);

    setTimeout(function() {
        fadeB.style.height = "0px";
        phone.style.opacity = "1";

    }, 4000);
}

Faded();