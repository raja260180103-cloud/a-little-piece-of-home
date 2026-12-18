function enterHome() {
    sessionStorage.setItem("musicStarted", "yes");
    window.location.href = "letter.html";
}

document.addEventListener("DOMContentLoaded", function() {
    const music = document.getElementById("background-music");

    if (!music) return;

    const started = sessionStorage.getItem("musicStarted");
    const savedTime = sessionStorage.getItem("musicTime");

    if (savedTime) {
        music.currentTime = Number(savedTime);
    }

    if (started === "yes") {
        music.play().catch(function() {
            console.log("Musik menunggu izin pemutaran.");
        });
    }

    music.addEventListener("timeupdate", function() {
        sessionStorage.setItem("musicTime", music.currentTime);
    });
});

const scriptURL = "https://script.google.com/macros/s/AKfycbxdVYTEX8jRCsFu4tpHo3PQlqOGwbbYH9HfR0of0Wp3lAvq2LcLOnRaj-zpr6N2tGcR/exec";

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("message-form");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(data)
        })
        .then(function () {
            alert("Terima kasih! Pesanmu sudah dikirim.");
            form.reset();
        })
        .catch(function () {
            alert("Pesan belum berhasil dikirim. Coba lagi.");
        });
    });
});
function toggleMusic() {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-toggle");

    if (!music) return;

    if (music.paused) {
        music.play().then(function () {
            button.textContent = "Ⅱ Pause Music";
        }).catch(function () {
            alert("Musik belum bisa diputar. Coba tekan tombol sekali lagi.");
        });
    } else {
        music.pause();
        button.textContent = "▶ Play Music";
    }
}