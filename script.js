const audio = document.getElementById("audio");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const progress = document.getElementById("progress");

const currentTimeElement = document.getElementById("currentTime");
const durationElement = document.getElementById("duration");

const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");

const playlist = document.getElementById("playlist");

const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");


/* =========================
   MUSIC LIBRARY
========================= */

const songs = [
    {
        title: "Song 1",
        artist: "My Music",
        file: "./music/music\\Badfella - Sidhu Moose Wala.mp3"
    },

    {
        title: "Song 2",
        artist: "My Music",
        file: "./music/music\\Chosen - Sidhu Moose Wala.mp3"
    },

    {
        title: "Song 3",
        artist: "My Music",
        file: "./music/music\\Dark Love - Sidhu Moose Wala.mp3"
    }
];


let currentIndex = 0;
let shuffle = false;
let repeat = false;


/* =========================
   LOAD SONG
========================= */

function loadSong(index) {

    if (songs.length === 0) {
        return;
    }

    if (index < 0) {
        index = songs.length - 1;
    }

    if (index >= songs.length) {
        index = 0;
    }

    currentIndex = index;

    const song = songs[index];

    audio.src = song.file;

    songTitle.textContent = song.title;

    artist.textContent = song.artist;

    currentTimeElement.textContent = "0:00";

    durationElement.textContent = "0:00";

    progress.value = 0;

    renderPlaylist();
}


/* =========================
   PLAY
========================= */

function playSong() {

    audio.play().catch(error => {

        console.error("Could not play song:", error);

        alert(
            "Music file could not be played. Check the music folder and filename."
        );

    });

}


/* =========================
   PLAY / PAUSE
========================= */

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        audio.pause();

    }

});


/* =========================
   PLAY EVENT
========================= */

audio.addEventListener("play", () => {

    playButton.innerHTML =
        '<i class="fa-solid fa-pause"></i>';

    document
        .querySelector(".player")
        .classList.add("playing");

});


/* =========================
   PAUSE EVENT
========================= */

audio.addEventListener("pause", () => {

    playButton.innerHTML =
        '<i class="fa-solid fa-play"></i>';

    document
        .querySelector(".player")
        .classList.remove("playing");

});


/* =========================
   PREVIOUS
========================= */

previousButton.addEventListener("click", () => {

    loadSong(currentIndex - 1);

    playSong();

});


/* =========================
   NEXT
========================= */

nextButton.addEventListener("click", () => {

    if (shuffle) {

        let randomIndex;

        do {

            randomIndex =
                Math.floor(
                    Math.random() * songs.length
                );

        } while (
            songs.length > 1 &&
            randomIndex === currentIndex
        );

        loadSong(randomIndex);

    } else {

        loadSong(currentIndex + 1);

    }

    playSong();

});


/* =========================
   SONG ENDED
========================= */

audio.addEventListener("ended", () => {

    if (repeat) {

        audio.currentTime = 0;

        playSong();

    } else {

        nextButton.click();

    }

});


/* =========================
   LOADED
========================= */

audio.addEventListener("loadedmetadata", () => {

    durationElement.textContent =
        formatTime(audio.duration);

});


/* =========================
   PROGRESS
========================= */

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) {
        return;
    }

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;

    currentTimeElement.textContent =
        formatTime(audio.currentTime);

});


/* =========================
   SEEK
========================= */

progress.addEventListener("input", () => {

    if (!audio.duration) {
        return;
    }

    audio.currentTime =
        (progress.value / 100) *
        audio.duration;

});


/* =========================
   SHUFFLE
========================= */

shuffleButton.addEventListener("click", () => {

    shuffle = !shuffle;

    shuffleButton.classList.toggle(
        "active",
        shuffle
    );

});


/* =========================
   REPEAT
========================= */

repeatButton.addEventListener("click", () => {

    repeat = !repeat;

    repeatButton.classList.toggle(
        "active",
        repeat
    );

});


/* =========================
   FORMAT TIME
========================= */

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        (secs < 10 ? "0" : "") +
        secs
    );
}


/* =========================
   PLAYLIST
========================= */

function renderPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.className = "song";

        if (index === currentIndex) {

            item.classList.add("active");

        }

        item.innerHTML = `

            <div class="song-number">
                ${index + 1}
            </div>

            <i class="fa-solid fa-music"></i>

            <div class="song-info">

                <div class="song-name">
                    ${song.title}
                </div>

                <small>
                    ${song.artist}
                </small>

            </div>
        `;

        item.addEventListener("click", () => {

            loadSong(index);

            playSong();

        });

        playlist.appendChild(item);

    });

}


/* =========================
   AUDIO ERROR
========================= */

audio.addEventListener("error", () => {

    console.error(
        "Audio failed to load:",
        audio.src
    );

    songTitle.textContent = "Music file not found";

    artist.textContent =
        "Check your music folder and filename";

});


/* =========================
   START
========================= */

loadSong(0);