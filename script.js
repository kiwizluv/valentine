// ===============================
// ELEMENT SELECTOR
// ===============================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const landing = document.getElementById("landing");
const mainPage = document.getElementById("mainPage");


// ===============================
// YES BUTTON → MASUK KE PAGE 2
// ===============================

yesBtn.addEventListener("click", () => {

    // Fade out landing
    landing.style.opacity = "0";
    landing.style.transition = "opacity 0.6s ease";

    setTimeout(() => {
        landing.style.display = "none";
        mainPage.style.display = "block";

        // Fade in main page
        mainPage.style.opacity = "0";
        setTimeout(() => {
            mainPage.style.opacity = "1";
            mainPage.style.transition = "opacity 0.8s ease";
        }, 100);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 600);
});


// ===============================
// NO BUTTON → KABUR TERUS 😆
// ===============================

function moveButton() {

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const padding = 20;

    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    // Tambah efek sedikit rotate biar lucu
    const randomRotate = Math.floor(Math.random() * 40) - 20;
    noBtn.style.transform = `rotate(${randomRotate}deg)`;
}

// Hover desktop
noBtn.addEventListener("mouseenter", moveButton);

// Click mobile
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveButton();
});


// ===============================
// RESET POSISI SAAT RESIZE
// ===============================

window.addEventListener("resize", () => {
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.transform = "";
});