var header = document.getElementById("header");
var nav = document.getElementById("nav");

header.style.textAlign = "right";

nav.style.display = "flex";
nav.style.flexDirection = "column";
nav.style.alignItems = "center";

var items = nav.querySelectorAll("li");
items.forEach(function (li) {
    li.style.margin = "5px 0";
});

var originalImg = header.querySelector("img");
var clonedImg = originalImg.cloneNode(true);
clonedImg.style.position = "fixed";
clonedImg.style.left = "0";
clonedImg.style.bottom = "0";
// clonedImg.style.width = "250px";
document.body.appendChild(clonedImg);
