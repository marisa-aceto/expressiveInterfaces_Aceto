let fadeB = document.getElementById("fadeBlack3");
let stat1 = document.getElementById("stat1");
let stat2 = document.getElementById("stat2");
let stat3 = document.getElementById("stat3");
let stat4 = document.getElementById("stat4");
let named = localStorage.getItem("named");
let hired = localStorage.getItem("hired");
let partying = localStorage.getItem("partying");
let studying = localStorage.getItem("studying");


function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
    }, 1000);

    setTimeout(function() {
        fadeB.style.opacity = "0";
        stats.style.opacity = "1";
    }, 3000);
}

Faded();

if (hired == "true" && partying == "true") {
    stat1.textContent = "Goodnight " + named;
    stat2.textContent = "Today you got a job and a purse!";
    stat3.textContent = "You did not study, you partied.";
    stat4.textContent = "You had fun, but you're behind in class!";
}

else if (hired == "true" && studying == "true") {
    stat1.textContent = "Goodnight " + named;
    stat2.textContent = "Today you got a job and a purse!";
    stat3.textContent = "You did study!";
    stat4.textContent = "You have good grades and money!";
}

else if (hired == "false" && studying == "true") {
    stat1.textContent = "Goodnight " + named;
    stat2.textContent = "Today you still didn't get a job...";
    stat3.textContent = "You did study though!";
    stat4.textContent = "Hopefully your studying will payoff in the future!";
}

else if (hired == "false" && partying == "true") {
    stat1.textContent = "Goodnight " + named;
    stat2.textContent = "Today you still didn't get a job...";
    stat3.textContent = "You didn't even study...";
    stat4.textContent = "You had fun, but make responsibilities a priority in the future!";
}
