// Floating hearts every 500ms

setInterval(function(){

    let heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "absolute";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.top = "100vh";

    heart.style.fontSize = (20 + Math.random()*20) + "px";

    heart.style.animation = "float 5s linear";

    document.body.appendChild(heart);

    setTimeout(function(){

        heart.remove();

    },5000);

},500);

// Add animation dynamically

let style = document.createElement("style");

style.innerHTML = `
@keyframes float{

from{

transform:translateY(0);

opacity:1;

}

to{

transform:translateY(-120vh);

opacity:0;

}

}
`;

document.head.appendChild(style);