// First Screen
let firstScreen = document.getElementById("firstScreen");

// Letter Card
let letterCard = document.getElementById("letterCard");

// Typed Text
let typedText = document.getElementById("typedText");

// Hearts Container
let hearts = document.getElementById("hearts");


// ==========================
// Show Letter After 4 Seconds
// ==========================

setTimeout(function(){

    firstScreen.style.display = "none";

    letterCard.style.display = "block";

    typeLetter();

},4000);


// ==========================
// Birthday Letter
// ==========================

let message = `My Dear Chinni 👶🏻🫂❤️,

Happy Birthday to the king of my life 🤴🏽❤️

On this special day, my biggest prayer to my rayaru is that he blesses you with good health, happiness, endless success, and prosperity. May you continue to grow higher in every stage of your life, achieve all your dreams.

You are truly the magician of my life chinni💯. Ever since you became a part of my life, I have changed in so many beautiful ways. You have helped me become a better person without ever forcing me to change🫂🥹.

You are the best guide and decision-maker I could ever ask for. Whenever I am confused or don't know something🤭, you patiently teach me, support me.

Sometimes, I feel like you are my second parent🫂😁. Just as parents want nothing more than to see their child grow, succeed, and become a better person, you always wish the same for me. You celebrate my achievements, motivate me, and never stop believing in my potential.

To me, you are truly God's greatest gift🧚🏼‍♂️💋. I feel so lucky and blessed to have you in my life—not just as my partner, but also as my best friend, my mentor, my biggest supporter, and my safe place😌🫂.

Thank you for every lesson you have taught me, for always standing by my side, and for believing in me even when I doubted myself. I will always be grateful for everything you have done for me💋🫂.

Happy Birthday, My chinni. ❤️

I Love YOU so much chinni. 🤴🏽🌎♾️🫂💋🫀🧚🏼‍♂️

uuuuummmmaaaa uuuuuummmaaaa uuuuuummmaaaa 💋💋💋💋💋💋`


// ==========================
// Typing Effect
// ==========================

let index = 0;

function typeLetter(){

    if(index < message.length){

        typedText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

    else{

        setTimeout(function(){

            window.location.href = "ending.html";

        },3000); // Wait 3 seconds after typing

    }

}

// ==========================
// Floating Hearts
// ==========================

function createHeart(){

    let heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (18 + Math.random()*22) + "px";

    heart.style.animationDuration = (4 + Math.random()*3) + "s";

    hearts.appendChild(heart);

    setTimeout(function(){

        heart.remove();

    },7000);

}

setInterval(createHeart,400);