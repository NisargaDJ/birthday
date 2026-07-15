let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let welcomePage = document.getElementById("welcomePage");
let cakePage = document.getElementById("cakePage");
let flame = document.getElementById("flame");
let candle = document.getElementById("candle")

yesBtn.onclick = function(){

    welcomePage.style.display="none";

    cakePage.style.display="block";

    setTimeout(function(){

        flame.style.opacity="0";

    },5000);

}

noBtn.onclick = function(){

    alert("Hey You Ass hole! Click the YES button 🤬");

}


let surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.onclick = function () {
    window.location.href = "letter.html";
};

setTimeout(function () {

    flame.style.opacity = "0";

    surpriseBtn.style.display = "inline-block";

}, 7000);

