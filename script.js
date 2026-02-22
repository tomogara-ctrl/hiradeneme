const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

/* ❌ No butonu kaçma */
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * (questionContainer.offsetWidth - 100));
  const newY = Math.floor(Math.random() * (questionContainer.offsetHeight - 50));

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

/* ❤️ Yes butonu */
yesBtn.addEventListener("click", () => {

  // Müzik otomatik başlasın
  if (music.paused) {
    music.volume = 0;
    music.play();

    let fade = setInterval(() => {
      if (music.volume < 1) {
        music.volume += 0.05;
      } else {
        clearInterval(fade);
      }
    }, 200);

    musicBtn.textContent = "Durdur 😢";
  }

  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
});

/* 🎵 Sağ üst buton kontrolü */
musicBtn.addEventListener("click", () => {

  if (music.paused) {
    music.volume = 0;
    music.play();

    let fade = setInterval(() => {
      if (music.volume < 1) {
        music.volume += 0.05;
      } else {
        clearInterval(fade);
      }
    }, 200);

    musicBtn.textContent = "Durdur 😢";
  } else {
    music.pause();
    musicBtn.textContent = "Bas korkma";
  }
});