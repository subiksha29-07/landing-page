function showMessage() {
    alert("Welcome bro 😎🔥 Your landing page is working!");
}

// Optional: typing effect
const text = "Welcome to My Landing Page 🚀";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.getElementById("title").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 50);
    }
}

// Clear text and start typing
window.onload = () => {
    document.getElementById("title").innerHTML = "";
    typingEffect();
};