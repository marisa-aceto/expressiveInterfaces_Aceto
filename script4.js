let fadeB = document.getElementById("fadeBlack3");
let icons = document.getElementsByClassName("icon");
let icon1 = document.getElementById("icon1");
let icon2 = document.getElementById("icon2");
let icon3 = document.getElementById("icon3");
let icon4 = document.getElementById("icon4");
let bubble = document.getElementById("textBubble");
let icon5 = document.getElementById("customerWant");
let cash = document.getElementById("cash");
let counter = document.getElementById("counter");
let points = 0;
let named = localStorage.getItem("named");


let drinks = ["images/latte-art.png", "images/matcha-latte.png", "images/iced-coffee.png", "images/coffee.png" ];

function Faded() {
    setTimeout(function() {
        fadeB.style.opacity = "0";
    }, 1000);

    setTimeout(function() {
        fadeB.style.height = "0";
        cash.style.opacity = "1";
        counter.style.opacity = "1";
        for (icon of icons){
            icon.style.opacity = "1";
            icon.style.zIndex = "103";
        }
        bubble.style.opacity = "1";
        bubble.style.zIndex = "1";
        icon5.style.opacity = "1";
        icon5.style.zIndex = "104";
    }, 3000);
}

Faded();

let randomDrink = Math.floor(Math.random() * drinks.length);
icon5.src = drinks[randomDrink];

icon1.addEventListener("click", function () {
    if (icon5.src != icon1.src) {
        points -= 1;
        alert("wrong drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }
    else {
        points += 1;
        alert("correct drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }

    if (points == 5) {
    setTimeout(function() {
        alert("expert barista " + named + ", you're hired!")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "true");
        window.location.href = "index5.html";
    }, 5000);
}

if (points == -5) {
    setTimeout(function() {
        alert("terrible barista " + named + ", you're not hired...")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "false");
        window.location.href = "index6.html";
    }, 5000);
}
});

icon2.addEventListener("click", function () {
    if (icon5.src != icon2.src) {
        points -= 1;
        alert("wrong drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }
    else {
        points += 1;
        alert("correct drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }

    if (points == 5) {
    setTimeout(function() {
        alert("expert barista " + named + ", you're hired!")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "true");
        window.location.href = "index5.html";
    }, 5000);
}

if (points == -5) {
    setTimeout(function() {
        alert("terrible barista " + named + ", you're not hired...")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "false");
        window.location.href = "index6.html";
    }, 5000);
}
});

icon3.addEventListener("click", function () {
    if (icon5.src != icon3.src) {
        points -= 1;
        alert("wrong drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }
    else {
        points += 1;
        alert("correct drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }

    if (points == 5) {
    setTimeout(function() {
        alert("expert barista " + named + ", you're hired!")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "true");
        window.location.href = "index5.html";
    }, 5000);
}

if (points == -5) {
    setTimeout(function() {
        alert("terrible barista " + named + ", you're not hired...")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "false");
        window.location.href = "index6.html";
    }, 5000);
}
});

icon4.addEventListener("click", function () {
    if (icon5.src != icon4.src) {
        points -= 1;
        alert("wrong drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }
    else {
        points += 1;
        alert("correct drink. Points: " + points);
        randomDrink = Math.floor(Math.random() * drinks.length);
        icon5.src = drinks[randomDrink];
    }

    if (points == 5) {
    setTimeout(function() {
        alert("expert barista " + named + ", you're hired!")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "true");
        window.location.href = "index5.html";
    }, 5000);
}

if (points == -5) {
    setTimeout(function() {
        alert("terrible barista " + named + ", you're not hired...")
    }, 1000);

    setTimeout(function() {
        localStorage.setItem("hired", "false");
        window.location.href = "index6.html";
    }, 5000);
}
});





