let fadeB = document.getElementById("fadeBlack2");
let glasses = document.getElementById("glasses");
let phone = document.getElementById("phone");
let phone2h = document.getElementById("phone2h");
let phone2i = document.getElementById("phone2i");
let wakeUp = document.getElementById("wakeUp");
let alarm = document.getElementById("alarm");
let named = localStorage.getItem("named");

function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";

    }, 2000);

    setTimeout(function() {
        glasses.style.opacity = "1";
        phone.style.opacity = "1";

    }, 3000);

    setTimeout(function() {
        fadeB.style.height = "0px";
        glasses.style.zIndex = "3";

    }, 7000);
}

Faded();

glasses.addEventListener("click", function () {
    wakeUp.style.filter = "blur(0px)";
    glasses.style.opacity = "0";
    phone.style.zIndex = "3";
    phone.style.pointerEvents = "all";
});

phone.addEventListener("click", function () {
    alarm.muted = true;
    phone.style.opacity = "0";
    phone2h.style.opacity = "1";
    phone2h.textContent = "Reminder " + named + ": Go to class!"
    phone2i.style.opacity = "1";

    setTimeout(function() {
        phone2h.style.scale = "4";
        phone2i.style.scale = "4";

    }, 4000);

    setTimeout(function() {
        window.location.href = "index3.html";

    }, 7000);
});




