
// MUSIC FUNCTIONALITY

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {
        music.play();
        musicButton.innerHTML = "♫ Pause Music";
    } else {
        music.pause();
        musicButton.innerHTML = "♫ Play Music";
    }

});


// ENTER OUR STORY - HEART ANIMATION

const enterButton = document.getElementById("enterStoryButton");
const heroSection = document.getElementById("heroSection");
const storySection = document.getElementById("storySection");

enterButton.addEventListener("click", function () {

    enterButton.disabled = true;

    // Hearts to display
    const hearts = ["❤️", "💕", "💗", "💖", "💘"];

    // Create 45 hearts
    for (let i = 0; i < 45; i++) {

        const heart = document.createElement("span");

        heart.className = "heart-burst";

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.setProperty(
            "--x",
            (Math.random() - 0.5) * window.innerWidth * 1.5 + "px"
        );

        heart.style.setProperty(
            "--y",
            (Math.random() - 0.5) * window.innerHeight * 1.5 + "px"
        );

        heart.style.setProperty(
            "--rotation",
            Math.random() * 360 + "deg"
        );

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1600);
    }

    // Hide welcome page
    heroSection.classList.add("hide-hero");

    // Show story after animation
    setTimeout(() => {

        heroSection.style.display = "none";

        storySection.classList.add("show-story");

    }, 1000);

});
