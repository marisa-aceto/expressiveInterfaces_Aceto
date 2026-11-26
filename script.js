let thoughts = document.getElementsByClassName("thoughts");
let newX;
let newY;
let rect;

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

