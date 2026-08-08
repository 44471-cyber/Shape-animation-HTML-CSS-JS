const titleEl = document.getElementById("title");
const circleEl = document.getElementById("circle");
const squareEl = document.getElementById("square");
const shape1 = document.getElementById("crimson");
const shape2 = document.getElementById("darkblue");
const shape3 = document.getElementById("purple");
const shape4 = document.getElementById("green");
const shape5 = document.querySelector(".loader");
function turnCircle() {
    titleEl.textContent = "Circles";
    shape1.style.borderRadius = "100%";
    shape2.style.borderRadius = "100%";
    shape3.style.borderRadius = "100%";
    shape4.style.borderRadius = "100%";
    shape5.style.borderRadius = "100%";
    squareEl.style.display = "inline-block";
    circleEl.style.display = "none";
}
function turnSquare() {
    titleEl.textContent = "Squares"
    shape1.style.borderRadius = "0";
    shape2.style.borderRadius = "0";
    shape3.style.borderRadius = "0";
    shape4.style.borderRadius = "0";
    shape5.style.borderRadius = "0";
    squareEl.style.display = "none";
    circleEl.style.display = "inline-block";
}
