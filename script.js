function enterHome() {
    sessionStorage.setItem("musicStarted", "yes");
    window.location.href = "letter.html";
}


// MUSIK
document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-toggle");

    if (!music) return;

    function saveMusicTime() {
        if (!isNaN(music.currentTime)) {
            sessionStorage.setItem("musicTime", music.currentTime);
        }
    }

    function restoreMusicTime() {
        const savedTime = sessionStorage.getItem("musicTime");

        if (savedTime !== null && Number(savedTime) > 0) {
            music.currentTime = Number(savedTime);
        }
    }

    // Pulihkan posisi musik setelah file audio siap
    music.addEventListener("loadedmetadata", restoreMusicTime);

    if (music.readyState >= 1) {
        restoreMusicTime();
    }

    // Simpan posisi musik
    music.addEventListener("timeupdate", saveMusicTime);
    window.addEventListener("pagehide", saveMusicTime);

    // Putar otomatis jika sebelumnya sudah dimulai
    if (sessionStorage.getItem("musicStarted") === "yes") {
        music.play().catch(function () {
            console.log("Tekan tombol Play Music untuk memutar musik.");
        });
    }

    // Atur tombol musik
    if (button) {
        music.addEventListener("play", function () {
            button.textContent = "Ⅱ Pause Music";
        });

        music.addEventListener("pause", function () {
            button.textContent = "▶ Play Music";
        });
    }
});


// TOMBOL PLAY DAN PAUSE
function toggleMusic() {
    const music = document.getElementById("background-music");

    if (!music) return;

    if (music.paused) {
        music.play().catch(function () {
            alert("Musik belum bisa diputar. Coba tekan tombol sekali lagi.");
        });
    } else {
        music.pause();
    }
}


// GOOGLE SHEETS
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