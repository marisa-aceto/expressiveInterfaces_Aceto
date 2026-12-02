let fadeB = document.getElementById("fadeBlack3");
let phone = document.getElementById("phone3");
let insta = document.getElementById("instaOutline");
let feed = document.getElementById("scrolling");
let pictures = document.getElementsByClassName("instaPics");
let named = localStorage.getItem("named");
let username = document.getElementById("username");


function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";

    }, 1000);

    setTimeout(function() {
        fadeB.style.height = "0px";
        phone.style.opacity = "1";

    }, 3000);

    setTimeout(function() {
        fadeB.style.height = "0px";
        phone.style.animation = "up 8s ease";

    }, 4000);

    setTimeout(function() {
        phone.style.top = "25%";

    }, 6000);
    setTimeout(function() {
        insta.style.opacity = "1";
        username.style.opacity = "1";
        username.textContent = "@" + named + "lovesInsta";
        feed.style.opacity = "1";
        phone.style.opacity = "0";

    }, 14000);

}

Faded();