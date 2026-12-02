let thoughts = document.getElementsByClassName("thoughts");
let newX;
let newY;
let rect;
let thoughtSec = document.getElementById("thoughtSection");
let fadeB = document.getElementById("fadeBlack");
let final = document.getElementById("finalThought");
let naming = document.getElementsByClassName("nameC");
let called = false;


function thoughtBubbles () {

    for (let thought of thoughts) {

        let newX2 = Math.random() * 100;
        let newY2 = Math.random() * 100;

        thought.style.left = newX2 + "%";
        thought.style.top = newY2 + "%";

        thought.style.fontSize = (Math.random() * 100) + "px";

}
}

thoughtBubbles();
setInterval(thoughtBubbles, 3000);

document.addEventListener("mousemove", function(event) {

    for (let thought of thoughts) {

        rect = thought.getBoundingClientRect();

        newX = event.clientX - (rect.left + rect.width / 2);
        newY = event.clientY - (rect.top + rect.height / 2);

        if (Math.abs(newX) < 200 && Math.abs(newY) < 200){

            thought.style.left = newX + "%";
            thought.style.top = newY + "%";

        }
    }

});

fadeB.addEventListener("click", function () {

    if (called) {

    fadeB.style.animation = "fading 10s ease"

    setTimeout(function() {
        fadeB.style.opacity = "1";

    }, 10000);

    setTimeout(function() {
        final.style.opacity = "1";
    }, 15000);

    setTimeout(function() {
        window.location.href = "index2.html";
    }, 20000);

    }

});

function Named() {
    let name = document.getElementById("named").value;

    localStorage.setItem("named", name);

    for (let n of naming) {
        n.style.opacity = "0";
    }

    called = true;


}

